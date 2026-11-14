/**
 * File: src/hooks/useSpeechToText.ts
 * Mục đích: Hook tích hợp Browser Native Web Speech API (webkitSpeechRecognition) để chuyển giọng nói sang văn bản với độ trễ bằng 0.
 * Thành phần chính:
 *   - useSpeechToText: Quản lý micro, phiên nhận dạng, chuyển đổi văn bản và trạng thái nghe.
 * Props/Inputs: onTranscriptCallback?: (text: string) => void.
 */

import { useState, useEffect, useRef, useCallback } from "react";
import { toast } from "sonner";

// Định nghĩa giao diện nhận diện giọng nói chuẩn Webkit
interface SpeechRecognitionEvent extends Event {
  results: {
    [index: number]: {
      [index: number]: {
        transcript: string;
      };
      isFinal: boolean;
    };
    length: number;
  };
}

interface SpeechRecognitionInstance extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: Event) => void) | null;
  onend: (() => void) | null;
}

export function useSpeechToText(onTranscript?: (text: string) => void) {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [isSupported, setIsSupported] = useState(true);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);

  // Giữ ref callback luôn cập nhật mà không kích hoạt tạo lại phiên nhận diện
  const onTranscriptRef = useRef(onTranscript);
  useEffect(() => {
    onTranscriptRef.current = onTranscript;
  }, [onTranscript]);

  // Kiểm tra tính tương thích của trình duyệt khi mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const windowWithSpeech = window as unknown as {
        webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
        SpeechRecognition?: new () => SpeechRecognitionInstance;
      };

      const SpeechRecognitionClass =
        windowWithSpeech.SpeechRecognition ||
        windowWithSpeech.webkitSpeechRecognition;

      if (!SpeechRecognitionClass) {
        setIsSupported(false);
      }
    }

    // Cleanup khi unmount: ngắt micro ngay lập tức để giải phóng tài nguyên phần cứng
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.onresult = null;
          recognitionRef.current.onerror = null;
          recognitionRef.current.onend = null;
          recognitionRef.current.abort();
        } catch {
          // ignore
        }
        recognitionRef.current = null;
      }
    };
  }, []);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        // Gỡ bỏ callback trước khi gọi abort để không bắn sự kiện error giả lập
        recognitionRef.current.onresult = null;
        recognitionRef.current.onerror = null;
        recognitionRef.current.onend = null;
        // Sử dụng abort() thay vì stop() để ngắt luồng mic phần cứng lập tức, không bị giữ treo 3-5s
        recognitionRef.current.abort();
      } catch (err) {
        console.warn("Speech recognition abort err:", err);
      }
      recognitionRef.current = null;
    }
    setIsListening(false);
  }, []);

  const startListening = useCallback(() => {
    if (typeof window === "undefined") return;

    const windowWithSpeech = window as unknown as {
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
      SpeechRecognition?: new () => SpeechRecognitionInstance;
    };

    const SpeechRecognitionClass =
      windowWithSpeech.SpeechRecognition ||
      windowWithSpeech.webkitSpeechRecognition;

    if (!SpeechRecognitionClass) {
      setIsSupported(false);
      toast.error("Trình duyệt không hỗ trợ Web Speech API", {
        description: "Vui lòng sử dụng Google Chrome hoặc Microsoft Edge trên máy tính để thu âm trực tiếp.",
      });
      return;
    }

    // Nếu đang có phiên cũ đang chạy, hủy ngay lập tức
    if (recognitionRef.current) {
      try {
        recognitionRef.current.onresult = null;
        recognitionRef.current.onerror = null;
        recognitionRef.current.onend = null;
        recognitionRef.current.abort();
      } catch {
        // ignore
      }
      recognitionRef.current = null;
    }

    try {
      const recognition = new SpeechRecognitionClass();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = "vi-VN";

      recognition.onresult = (event: SpeechRecognitionEvent) => {
        let currentText = "";
        for (let i = 0; i < event.results.length; i++) {
          const piece = event.results[i][0]?.transcript || "";
          if (piece) {
            if (currentText && !currentText.endsWith(" ") && !piece.startsWith(" ")) {
              currentText += " " + piece;
            } else {
              currentText += piece;
            }
          }
        }

        setTranscript(currentText);
        if (onTranscriptRef.current) {
          onTranscriptRef.current(currentText);
        }
      };

      recognition.onerror = (event: Event) => {
        const errorMsg = (event as { error?: string }).error;
        // Tuyệt đối bỏ qua các mã bình thường: "aborted" (khi người dùng chủ động tắt mic) và "no-speech" (khoảng lặng)
        if (errorMsg === "aborted" || errorMsg === "no-speech") {
          return;
        }

        setIsListening(false);
        recognitionRef.current = null;

        if (errorMsg === "not-allowed" || errorMsg === "service-not-allowed") {
          toast.error("Không có quyền truy cập Micro", {
            description: "Vui lòng cho phép quyền truy cập Micro trên trình duyệt để ghi âm.",
          });
        } else if (errorMsg === "network") {
          toast.error("Lỗi kết nối giọng nói", {
            description: "Không thể kết nối đến máy chủ nhận diện giọng nói. Vui lòng kiểm tra kết nối mạng.",
          });
        } else if (errorMsg) {
          toast.error("Lỗi nhận diện giọng nói", {
            description: `Mã lỗi Web Speech: ${errorMsg}`,
          });
        }
      };

      recognition.onend = () => {
        setIsListening(false);
        recognitionRef.current = null;
      };

      setTranscript("");
      recognition.start();
      recognitionRef.current = recognition;
      setIsListening(true);
    } catch (err) {
      console.warn("Speech recognition start err:", err);
      setIsListening(false);
      recognitionRef.current = null;
    }
  }, []);

  const toggleListening = useCallback(() => {
    if (!isSupported) {
      toast.error("Trình duyệt không hỗ trợ Web Speech API", {
        description: "Vui lòng sử dụng Google Chrome hoặc Microsoft Edge trên máy tính để thu âm trực tiếp.",
      });
      return;
    }
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  }, [isSupported, isListening, startListening, stopListening]);

  return {
    isListening,
    transcript,
    isSupported,
    startListening,
    stopListening,
    toggleListening,
    resetTranscript: () => setTranscript(""),
  };
}

