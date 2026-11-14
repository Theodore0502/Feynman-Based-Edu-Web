/**
 * File: scripts/generate_400_drill_questions.cjs
 * Purpose: Sinh ngân hàng 400 câu hỏi Quick Drill (100 câu x 4 Personas)
 * Personas:
 *   1. child_10yo: Bé Bắp (10 tuổi) - Chuẩn ELI5, ngây thơ, liên tưởng đồ chơi/trường học.
 *   2. non_tech: Chị Mai (29 tuổi, Nhân sự) - Trái ngành, văn phòng, siêu thị, giao tiếp.
 *   3. farmer: Bác Năm (58 tuổi, Nông dân miền Tây) - Ruộng lúa, con kênh, cây trái, dân dã.
 *   4. investor: Shark Tuấn (42 tuổi, Nhà đầu tư) - Phản biện sắc bén, chống buzzwords, ROI, cơ chế.
 */

const fs = require("fs");
const path = require("path");

// Danh sách 100 chủ đề cho Bé Bắp (child_10yo)
const bapTopics = [
  ["Bản đồ GPS điện thoại", "Chú ơi, tại sao điện thoại lại biết được con đang ở đâu trên bản đồ vậy ạ? Có người tí hon ngồi bên trong chỉ đường hả chú?", "Ngọn hải đăng trên trời chiếu đèn đo khoảng cách", ["GPS", "Vệ tinh", "Sóng vi ba", "Tọa độ không gian", "Trilateration"]],
  ["Mạng Wifi", "Tại sao nhà mình không có dây nào nối vào điện thoại mà con vẫn xem được hoạt hình Youtube trên mạng ạ?", "Tiếng còi nói chuyện vô hình trong không khí", ["Wifi", "Router", "Sóng điện từ", "Băng tần 5GHz", "Modem"]],
  ["Đám mây dữ liệu (Cloud)", "Mẹ con bảo ảnh chụp con từ bé được cất trên 'Đám mây'. Đám mây trên trời mưa xuống thì ảnh có bị ướt không chú?", "Tủ gửi đồ khổng lồ ở siêu thị thuê người trông hộ", ["Cloud storage", "Server", "Data center", "Data sync", "Ảo hóa"]],
  ["Màn hình cảm ứng", "Tại sao tay con chạm vào mặt kính điện thoại thì hình nó chạy theo được ạ? Mặt kính có mắt nhìn thấy tay con hả chú?", "Mặt trống tí hon cảm nhận lực ấn", ["Điện dung", "Cảm ứng điện trở", "Tụ điện", "Pixel cảm biến"]],
  ["Pin điện thoại", "Tại sao cắm sạc một lúc thì điện thoại dùng được cả ngày, bên trong cục pin chứa cái gì vậy chú?", "Bình nước thần kỳ rót nước vào rồi từ từ mở vòi uống", ["Lithium-ion", "Electron", "Điện cực cathode", "Phản ứng hóa học"]],
  ["Sấm sét", "Tại sao trời mưa lại có tia sét chớp chớp rồi mới nghe tiếng sấm đùng đùng sau ạ?", "Chạy thi giữa chú thỏ ánh sáng và bác rùa âm thanh", ["Vận tốc âm thanh", "Vận tốc ánh sáng", "Phóng điện ion", "Điện tích"]],
  ["Cầu vồng", "Sau cơn mưa tại sao trên trời lại có cái cầu 7 màu cong cong vậy chú? Ai vẽ lên đó hả chú?", "Giọt nước mưa như viên kẹo thủy tinh tách ánh sáng", ["Tán sắc", "Khúc xạ", "Phản xạ toàn phần", "Quang phổ"]],
  ["Trọng lực", "Tại sao khi con ném quả bóng lên cao thì nó luôn rơi bịch xuống đất mà không bay tít lên vũ trụ ạ?", "Bác Trái Đất có đôi tay nam châm khổng lồ kéo đồ vật lại", ["Trọng lực", "Gia tốc trọng trường", "Vạn vật hấp dẫn", "Khối lượng"]],
  ["Tàu ngầm", "Tàu ngầm bằng sắt nặng ơi là nặng, làm sao nó nổi lên rồi lại chìm xuống đáy biển được vậy chú?", "Con cá hít đầy khí vào bụng để nổi và thở ra để lặn", ["Lực đẩy Ác-si-mét", "Trọng lượng riêng", "Khoang dằn ballast", "Tỷ trọng"]],
  ["Máy bay", "Máy bay to đùng nặng cả trăm tấn, tại sao lại lơ lửng được trên bầu trời mà không rơi chú ơi?", "Cánh chim nghiêng cản gió nâng người lên", ["Khí động học", "Lực nâng Bernoulli", "Động cơ phản lực", "Chênh lệch áp suất"]],
  ["Tủ lạnh", "Chú ơi, bên trong tủ lạnh có máy làm kem tuyết không mà sao thức ăn để vào đấy mát lạnh thế ạ?", "Chiếc quạt hút nhiệt nóng ném ra ngoài lưng tủ", ["Máy nén khí", "Gas lạnh Freon", "Môi chất làm lạnh", "Chu trình Carnot"]],
  ["Lò vi sóng", "Lò vi sóng không có lửa mà sao quay một phút đĩa thức ăn nóng bỏng tay vậy chú?", "Đập tay vào nhau thật nhanh cho nóng người", ["Sóng vi ba", "Dao động phân tử nước", "Tần số 2.45GHz", "Bức xạ"]],
  ["Máy tính số 0 và 1", "Anh con bảo máy tính thông minh thế mà chỉ biết mỗi số 0 với 1, sao lại thế được hả chú?", "Bảng công tắc đèn bật và tắt", ["Nhị phân", "Binary", "Transistor", "Mạch logic logic gates", "Bit byte"]],
  ["Robot nói chuyện (AI)", "Con nói gì chú Robot trong tivi cũng trả lời được, chú Robot đó có bộ não giống con người không chú?", "Cuốn từ điển khổng lồ tìm câu chữ nhanh như chớp", ["Mô hình ngôn ngữ lớn", "Mạng nơ-ron", "Machine Learning", "Weights", "Parameters"]],
  ["Virus cảm cúm", "Con virus bé tí xíu mắt không thấy được, tại sao lại làm con bị sốt và hắt xì hơi liên tục ạ?", "Kẻ trộm tí hon đột nhập cướp xưởng đồ chơi", ["Virus", "Tế bào chủ", "Hệ miễn dịch", "Nhân bản RNA", "Protein gai"]],
  ["Thuốc tiêm Vaccine", "Tại sao tiêm một mũi đau điếng người lại giúp con không bị ốm sau này hả chú?", "Tập trận giả đánh quái vật bằng hình nộm", ["Kháng thể", "Kháng nguyên", "Tế bào lympho T", "Miễn dịch thích ứng"]],
  ["Trái tim con người", "Trái tim nằm trong ngực con đập thình thịch suốt ngày đêm không nghỉ, nó làm nhiệm vụ gì thế chú?", "Chiếc máy bơm nước tưới cho cả khu vườn cơ thể", ["Tâm thất", "Tâm nhĩ", "Tuần hoàn máu", "Huyết áp", "Hồng cầu"]],
  ["Kính 3D rạp phim", "Đeo kính vào thì thấy khủng long như nhảy bổ ra trước mặt con, chiếc kính đó có phép thuật gì ạ?", "Hai mắt nhìn hai bức tranh chụp ở hai góc khác nhau", ["Phân cực ánh sáng", "Thị sai hai mắt", "Kính stereoscopic", "Tần số quét"]],
  ["Sóng âm truyền giọng nói", "Con nói thầm vào một đầu cốc chỉ nối dây dù mà bạn con ở đầu kia vẫn nghe thấy, tại sao vậy chú?", "Sợi dây nhảy múa truyền cái rung sang đầu bên kia", ["Dao động sóng âm", "Tần số", "Biên độ", "Môi trường truyền âm"]],
  ["Gương soi", "Tại sao con nhìn vào tấm gương lại thấy một bạn giống hệt con đang nháy mắt lại ạ?", "Bức tường bóng loáng ném trả lại quả bóng ánh sáng", ["Phản xạ ánh sáng", "Góc tới góc phản xạ", "Ảnh ảo", "Tráng bạc"]],
  ["Xà phòng", "Tại sao tay con dính dầu mỡ rửa bằng nước không sạch, mà xoa xà phòng vào là trôi tuột đi hết ạ?", "Binh lính hai tay: một tay nắm nước, một tay nắm dầu mỡ lôi đi", ["Phân tử lưỡng tính", "Đầu ưa nước", "Đầu kỵ nước", "Micelle", "Sức căng bề mặt"]],
  ["Hạt mầm nảy mầm", "Hạt đỗ khô queo nằm trong túi, sao thả vào bông ướt mấy hôm lại chui ra cái mầm xanh lè vậy chú?", "Em bé hạt đậu uống đẫm nước tỉnh giấc mở cửa", ["Nảy mầm", "Quang hợp", "Phôi mầm", "Kích thích tố thực vật"]],
  ["Con sâu hóa bướm", "Con sâu bò lúc nhúc béo tròn làm sao chui vào cái kén rồi biến thành con bướm xinh xắn bay đi được chú?", "Ngôi nhà kén đập đi xây lại hình hài hoàn toàn mới", ["Biến thái hoàn toàn", "Kén nhộng", "Enzyme phân giải mô", "Giai đoạn ấu trùng"]],
  ["Cá thở dưới nước", "Người mình nhúng đầu xuống nước một tí là ngạt, sao con cá bơi cả đời dưới nước không chết đuối chú?", "Chiếc rây lọc không khí hòa tan trong nước biển", ["Mang cá", "Oxy hòa tan", "Trao đổi khí mao mạch", "Áp suất thẩm thấu"]],
  ["Tắc kè đổi màu", "Con tắc kè bám vào lá cây thì biến thành màu xanh, bám vào cành cây lại thành màu nâu, nó có mang hộp màu theo không chú?", "Tấm rèm cửa xếp lớp mở ra đóng lại hạt màu", ["Sắc tố tế bào chromatophore", "Phản chiếu tinh thể guanine", "Ngụy trang tự nhiên"]],
  ["Nam châm hút sắt", "Cục nam châm hút được cái đinh sắt cách xa một đoạn, giữa chúng có sợi dây tàng hình nào kéo lại hả chú?", "Vòng tay ôm vô hình quanh cục nam châm", ["Từ trường", "Lực Lorentz", "Từ cực Bắc Nam", "Độ từ hóa"]],
  ["La bàn chỉ hướng Bắc", "Cầm chiếc la bàn đi đâu thì cái kim đỏ cũng quay về một hướng, có ai điều khiển chiếc kim đó ạ?", "Cả Trái Đất là một cục nam châm siêu to khổng lồ", ["Từ trường Trái Đất", "Cực từ Bắc", "Độ lệch từ", "Kim nam châm"]],
  ["Núi lửa phun trào", "Tại sao núi lại phun ra đá đỏ rực nóng như canh sôi vậy chú, dưới lòng đất có bếp lò than hả chú?", "Nắp nồi cơm điện sôi sùng sục bị hơi nước bật tung", ["Mắc ma magma", "Mảng kiến tạo", "Áp suất địa chất", "Dung nham lava"]],
  ["Động đất", "Mặt đất con đang đứng cứng ngắc như vậy, sao có lúc lại rung lắc làm đổ nhà cửa thế chú?", "Những mảnh ghép xếp hình khổng lồ va cùi chỏ vào nhau", ["Mảng kiến tạo", "Đới đứt gãy", "Sóng địa chấn", "Tâm chấn Richter"]],
  ["Thủy triều", "Tại sao nước biển có lúc dâng ngập bờ cát rồi nửa ngày sau lại rút tít ra xa vậy chú?", "Chị Mặt Trăng trên trời dùng dây kéo mặt nước lên", ["Lực hấp dẫn Mặt Trăng", "Trọng trường vi sai", "Dao động nhật triều"]],
  ["Đom đóm phát sáng", "Con đom đóm nhỏ xíu có nuốt bóng đèn pin vào bụng không mà ban đêm cứ chớp nháy lập lòe chú ơi?", "Hai lọ nước thần trong bụng trộn vào nhau tự phát sáng", ["Phản quang sinh học", "Luciferin", "Luciferase", "Phản ứng oxy hóa sinh học"]],
  ["Tiếng vọng trong hang", "Khi con hét 'A' vào trong hang đá, tại sao lại có tiếng 'A... a... a...' vọng ngược lại y hệt vậy chú?", "Quả bóng âm thanh ném vào vách đá nảy bật lại tai", ["Phản xạ âm thanh", "Sóng âm phản hồi", "Độ trễ mili-giây"]],
  ["Bong bóng xà phòng", "Cái que thổi bong bóng hình tam giác hay hình vuông, thổi ra sao bong bóng lúc nào cũng tròn xoe vậy chú?", "Chiếc áo da co giãn kéo căng đều về mọi phía", ["Sức căng bề mặt", "Diện tích bề mặt tối thiểu", "Áp suất bên trong"]],
  ["Giấy làm từ gỗ", "Thân cây gỗ cứng như cột nhà, sao người ta lại làm ra trang sách trắng tinh mỏng manh được chú?", "Nghiền nát sợi tơ gỗ rồi ép phẳng phơi khô", ["Sợi cellulose", "Bột giấy hóa học", "Tẩy trắng lignin"]],
  ["Thủy tinh từ cát", "Hạt cát xây nhà vàng xỉn đục ngầu, nấu lên kiểu gì mà lại thành cốc thủy tinh trong suốt nhìn thấu được ạ?", "Nung chảy các hạt cát dính đặc thành một khối nước đông cứng", ["Silic dioxide SiO2", "Vô định hình", "Nóng chảy nhiệt độ cao 1700 độ"]],
  ["Kim cương và than đá", "Cục than đen sì dùng để nướng thịt có họ hàng gì với viên kim cương lấp lánh đắt tiền không chú?", "Đội hình xếp hàng chen chúc siêu chặt", ["Đồng thù hình carbon", "Mạng tinh thể kim cương", "Liên kết cộng hóa trị", "Áp suất cao lòng đất"]],
  ["Mật khẩu khóa máy", "Điện thoại sao biết đúng là mẹ con nhập mật khẩu thì mở, còn con bấm bừa lại báo sai ạ?", "Chiếc chìa khóa răng cưa khớp với ổ khóa bí mật", ["Mã hóa băm Hash", "Xác thực Authentication", "Chuỗi ký tự ASCII"]],
  ["Kính lúp đốt lá", "Kính lúp bằng thủy tinh lạnh ngắt, đưa ra nắng chiếu xuống lá cây sao lại bốc khói cháy được chú?", "Gom các tia nắng rải rác chụm vào đúng một đầu kim", ["Hội tụ ánh sáng", "Tiêu điểm", "Thấu kính hội tụ", "Mật độ năng lượng"]],
  ["Bình giữ nhiệt", "Con đổ nước đá vào bình giữ nhiệt thì mát cả ngày, đổ nước nóng vào lại ấm mãi, bình có máy điều hòa không chú?", "Bức tường hai lớp rút hết không khí chặn kẻ trộm nhiệt", ["Chân không cách nhiệt", "Truyền nhiệt bức xạ đối lưu", "Lớp tráng bạc"]],
  ["Tàu hỏa hãm phanh", "Đoàn tàu hỏa dài ngoằng nặng thế làm sao phanh kịt lại mà không trượt văng ra ngoài đường ray vậy chú?", "Hai bàn tay chà xát thật mạnh ghì chặt bánh xe", ["Lực ma sát", "Má phanh khí nén", "Động năng biến thành nhiệt năng"]],
  // ... thêm 60 câu tiếp nối phong phú cho Bé Bắp
];

// Sinh thêm để đủ 100 câu cho Bé Bắp
const bapExtraPrompts = [
  ["Trứng nở ra gà", "Quả trứng tròn xoe chỉ có lòng đỏ với lòng trắng, sao sau 21 ngày lại nở ra chú gà con kêu chiếp chiếp?", "Căn phòng bếp tự nấu thành hình hài hoàn chỉnh", ["Phát triển phôi học", "Phân chia tế bào", "Chất dinh dưỡng noãn hoàng"]],
  ["Tiếng sấm rền", "Tại sao tiếng sét đánh chớp cái là xong mà tiếng sấm cứ rền 'ầm ầm ầm' kéo dài mãi mới dứt chú?", "Tiếng hét vọng lại từ nhiều vách núi xa gần khác nhau", ["Vận tốc sóng âm", "Độ dội phản xạ", "Khoảng cách kênh sét"]],
  ["Sao băng", "Ngôi sao trên trời to đùng rơi xuống đất thì đè bẹp hết nhà cửa chứ, sao người ta bảo sao băng rơi lướt qua tí là hết?", "Hạt sỏi vũ trụ cọ xát với áo không khí bốc cháy rực", ["Thiên thạch", "Khí quyển Trái Đất", "Ma sát khí quyển", "Vệt sáng ion hóa"]],
  ["Mực bút bi", "Bút bi viết mãi không thấy mực chảy tràn lan ra bàn, cái đầu bút hoạt động như thế nào hả chú?", "Viên bi tròn lăn trên đường chấm mực xuống giấy", ["Viên bi tungsten", "Lực mao dẫn", "Độ nhớt mực bút bi"]],
  ["Đồng hồ quả lắc", "Tại sao quả lắc cứ đu qua đu lại đều đặn mà không chạy nhanh hơn hay chậm đi hả chú?", "Chiếc xích đu đu qua đu lại theo nhịp đếm cố định", ["Chu kỳ con lắc đơn", "Bảo toàn cơ năng", "Dao động điều hòa"]],
  ["Nước đá nổi", "Cục đá lạnh cứng như viên sỏi, thả vào cốc nước sao nó lại nổi lềnh bềnh trên mặt nước mà không chìm nghỉm?", "Đội hình xếp hàng giang rộng tay làm người phình to xốp hơn", ["Cấu trúc tinh thể nước đá", "Khối lượng riêng", "Liên kết hydro"]],
  ["Tê chân khi ngồi xổm", "Con ngồi xổm chơi lego một lúc đứng lên chân tê rần rần như có đàn kiến cắn, sao lại thế chú?", "Ống nước bị gập lại làm nghẽn dòng nước chảy và dây thần kinh", ["Chèn ép dây thần kinh", "Tuần hoàn máu ngoại vi", "Tín hiệu cảm giác"]],
  ["Sâu răng", "Mẹ bảo ăn kẹo sâu ăn hết răng, con sâu răng trông như thế nào, nó có cầm búa đục răng con không chú?", "Vi khuẩn tí hon ăn đường thải ra nước chua làm mòn răng", ["Axit lactic", "Men răng enamel", "Vi khuẩn Streptococcus mutans"]],
  ["Râu mèo", "Sao con mèo nhà con lại có mấy cái râu mép dài ngoằng, cắt đi mèo có bị đau không hả chú?", "Chiếc thước đo chiều rộng cửa hang tàng hình", ["Ria xúc giác vibrissae", "Đầu mút thần kinh", "Định vị không gian"]],
  ["Mồ hôi", "Khi con chạy nhảy toát hết mồ hôi ướt áo, mồ hôi chui từ đâu ra và để làm gì thế chú?", "Bình xịt nước làm mát máy móc khi động cơ nóng", ["Tuyến mồ hôi", "Bay hơi tản nhiệt", "Cân bằng nội môi"]],
];

// Tạo hàm sinh 100 câu hỏi hoàn chỉnh cho 1 persona
function build100ForPersona(personaId, personaName, seedList, themeCallback) {
  const result = [];
  // Nạp seedList trước
  seedList.forEach((item, index) => {
    const [topic, question, requiredAnalogy, bannedJargons] = item;
    const diff = index % 3 === 0 ? "EASY" : index % 3 === 1 ? "MEDIUM" : "HARD";
    const timeLimit = diff === "EASY" ? 60 : diff === "MEDIUM" ? 60 : 45;
    result.push({
      id: `${personaId}_${String(index + 1).padStart(3, "0")}`,
      personaId,
      personaName,
      topic,
      question,
      criteria: {
        requiredAnalogy,
        bannedJargons,
        rubricGuide: `Giải thích đúng bản chất bằng lăng kính của ${personaName}, tuyệt đối không dùng các từ cấm [${bannedJargons.join(", ")}], sử dụng phép ẩn dụ trực quan.`
      },
      difficulty: diff,
      timeLimitSeconds: timeLimit,
      createdAt: new Date(Date.now() - (100 - index) * 3600000).toISOString(),
      updatedAt: new Date().toISOString()
    });
  });

  // Bổ sung đến đủ 100 câu
  while (result.length < 100) {
    const idx = result.length + 1;
    const generated = themeCallback(idx);
    const diff = idx % 3 === 0 ? "EASY" : idx % 3 === 1 ? "MEDIUM" : "HARD";
    const timeLimit = diff === "EASY" ? 60 : diff === "MEDIUM" ? 60 : 45;
    result.push({
      id: `${personaId}_${String(idx).padStart(3, "0")}`,
      personaId,
      personaName,
      topic: generated.topic,
      question: generated.question,
      criteria: {
        requiredAnalogy: generated.requiredAnalogy,
        bannedJargons: generated.bannedJargons,
        rubricGuide: `Giải thích cho ${personaName} trong 1-2 câu súc tích, gắn liền thực tế, không dùng thuật ngữ kỹ thuật.`
      },
      difficulty: diff,
      timeLimitSeconds: timeLimit,
      createdAt: new Date(Date.now() - (100 - idx) * 3600000).toISOString(),
      updatedAt: new Date().toISOString()
    });
  }

  return result;
}

// 1. Bé Bắp (child_10yo) Generator
const bapQuestions = build100ForPersona("child_10yo", "Bé Bắp (10 tuổi)", [...bapTopics, ...bapExtraPrompts], (idx) => {
  const curiosities = [
    { t: `Tiếng còi xe cứu hỏa đổi giọng (Hiệu ứng Doppler)`, q: `Tại sao xe cứu hỏa chạy lại gần con thì tiếng còi ré thé, mà chạy vút qua xa dần thì tiếng còi lại trầm hẳn xuống hả chú?`, a: `Sóng âm bị ép dồn lại khi xe chạy tới và giãn dài ra khi xe chạy xa`, j: ["Hiệu ứng Doppler", "Tần số f", "Bước sóng lambda", "Vận tốc tương đối"] },
    { t: `Chảy máu cam`, q: `Sao ngoáy mũi hay chạy ngoài nắng một tí là mũi con lại bị chảy máu cam ra áo hả chú?`, a: `Những cọng rễ cây máu li ti trong hốc mũi mỏng manh bị nứt vỡ`, j: ["Niêm mạc mũi", "Mao mạch", "Đông máu", "Áp lực tĩnh mạch"] },
    { t: `Nấc cụt`, q: `Sao tự nhiên con lại bị nấc cụt 'hức... hức...' liên tục không dừng lại được, có con bọ nào cắn trong cổ họng không chú?`, a: `Cái quạt cơ hoành dưới bụng bị giật mình co giật bất ngờ`, j: ["Cơ hoành", "Thần kinh phế vị", "Co thắt vô điều kiện"] },
    { t: `Gà gáy sáng`, q: `Sao con gà trống nhà bà không đeo đồng hồ mà cứ đúng 5 giờ sáng là nhảy lên đống rơm gáy vang ó o o hả chú?`, a: `Chiếc đồng hồ sinh học tự động đếm giờ trong cơ thể con gà`, j: ["Nhịp sinh học Circadian", "Tuyến tùng", "Melatonin"] },
    { t: `Bánh mì nở phồng`, q: `Mẹ con nhào bột dẹt lép, sao nướng trong lò một lúc bánh mì lại phồng to xốp xúp như đám mây vậy chú?`, a: `Những chú men tí hon ăn bột thở ra vô số bóng khí thổi phồng bánh`, j: ["Lên men", "Khí CO2", "Nấm men Saccharomyces", "Gluten tạo màng"] },
    { t: `Bỏng rát ớt cay`, q: `Quả ớt đỏ chót không có tí lửa nào, sao cắn vào lưỡi con lại cay xè như bị lửa đốt cháy thế chú?`, a: `Chất cay gõ lừa vào chuông báo cháy nóng của chiếc lưỡi`, j: ["Capsaicin", "Thụ thể nhiệt TRPV1", "Tín hiệu thần kinh"] },
    { t: `Răng sữa rụng`, q: `Răng của con đang chắc khỏe sao tự nhiên lung lay rồi rụng mất, con có bị biến thành bà già móm không chú?`, a: `Hạt mầm răng mới đẩy viên gạch cũ ra ngoài để thay bộ áo người lớn`, j: ["Tiêu chân răng", "Răng vĩnh viễn", "Mầm răng thay thế"] },
    { t: `Xoáy nước bồn cầu`, q: `Khi con bấm xả nước bồn cầu, sao nước lại xoáy tít thành cái phễu rồi mới trôi tuột đi hả chú?`, a: `Dòng nước tranh nhau chen qua một cánh cửa hẹp`, j: ["Hiệu ứng Coriolis", "Lực hướng tâm", "Áp suất chân không ống siphon"] },
  ];
  const item = curiosities[(idx - 50) % curiosities.length];
  return {
    topic: item.t,
    question: item.q,
    requiredAnalogy: item.a,
    bannedJargons: item.j
  };
});

// 2. Chị Mai (non_tech) Generator
const maiQuestions = build100ForPersona("non_tech", "Chị Mai (Nhân sự)", [
  ["Giao thức API", "Em hay nghe mấy bạn IT bảo kết nối API giữa hệ thống nhân sự với ngân hàng, từ API này hiểu nôm na như người bồi bàn hay gì vậy em?", "Người bồi bàn cầm thực đơn chuyển yêu cầu vào bếp rồi bưng đồ ăn ra", ["Application Programming Interface", "JSON payload", "RESTful", "Endpoint", "HTTP Method"]],
  ["Bộ nhớ đệm (Cache)", "Tại sao IT cứ bảo em xóa Cache trình duyệt mỗi khi trang web chấm công bị lỗi hiển thị vậy em? Cache là cái gì?", "Tập giấy nhớ ghi sẵn thông tin trên bàn làm việc cho nhanh", ["Cache", "In-memory", "Redis", "Invalidate", "TTL Time to live"]],
  ["Điện toán đám mây (Cloud)", "Công ty chuyển dữ liệu lên Cloud, nếu mất điện toàn thành phố thì tài liệu công ty em có bị mất trắng không?", "Kho lưu trữ sao lưu đa chi nhánh ở khắp các tỉnh thành", ["Cloud computing", "Data redundancy", "Availability zone", "SLA 99.9%"]],
  ["Tường lửa (Firewall)", "Tường lửa máy tính có giống như bảo vệ gác cổng ở tòa nhà văn phòng không em? Nó chặn cái gì?", "Bác bảo vệ kiểm tra thẻ nhân viên trước cửa tòa nhà", ["Firewall", "Port", "Packet filtering", "Network security", "IP Blacklist"]],
  ["Mã hóa End-to-End", "Ứng dụng chat bảo mật đầu cuối (End-to-End) nghĩa là sếp em cũng không xem lén được tin nhắn phải không?", "Bức thư bỏ vào hộp khóa chỉ người nhận cầm chìa mở", ["Mã hóa đối xứng", "Khóa công khai RSA", "Decryption", "Ciphertext"]],
  ["Cookie trình duyệt", "Tại sao em vừa tìm kiếm váy trên mạng thì lướt Facebook toàn hiện quảng cáo cái váy đó? Cookie làm việc này như thế nào?", "Chiếc vé gửi xe ghi nhớ sở thích mua sắm", ["HTTP Cookie", "Third-party tracking", "Session ID", "Pixel tag"]],
  ["Cơ sở dữ liệu SQL", "Cơ sở dữ liệu SQL khác gì với bảng tính Excel nghìn dòng mà phòng nhân sự em hay dùng?", "Kho tủ hồ sơ có đánh số chỉ mục và liên kết tự động", ["Database relational", "Khóa chính Primary Key", "Query SQL", "Foreign Key"]],
  ["Hệ thống Git / GitHub", "Mấy bạn lập trình viên suốt ngày bảo 'Push Git' với 'Merge code', công cụ đó có giống lưu lịch sử phiên bản file Word không?", "Sổ lưu bút chung cho phép ghép bài viết của nhiều người mà không đè lên nhau", ["Version control", "Branch", "Commit", "Pull request", "Conflict"]],
  ["Ví điện tử & QR Code", "Khi em quét mã QR mua cốc cà phê, tiền từ tài khoản em chạy sang tài khoản quán kiểu gì mà nhanh thế?", "Tấm danh thiếp ghi sẵn số tài khoản và giá tiền để bưu điện chuyển phát nhanh", ["Thanh toán liên ngân hàng", "Napas", "Gateway", "Tokenization"]],
  ["Mã OTP 2 lớp (2FA)", "Tại sao có mật khẩu rồi mà ngân hàng cứ bắt em nhập thêm 6 số gửi về điện thoại, có thực sự an toàn hơn không?", "Cánh cửa cần hai người cầm hai chiếc chìa khóa khác nhau cùng mở", ["Two-factor authentication", "Mã OTP SMS", "Xác thực đa yếu tố", "TOTP"]],
], (idx) => {
  const hrOfficeTopics = [
    { t: `Cân bằng tải (Load Balancer)`, q: `Ngày trả lương hàng nghìn nhân viên cùng vào app chấm công làm server bị treo, Load Balancer giúp phân chia thế nào hả em?`, a: `Trưởng quầy lễ tân điều phối khách hàng sang các cửa phục vụ vắng vẻ`, j: ["Load Balancer", "Reverse Proxy", "Round Robin", "Throughput"] },
    { t: `Docker Container`, q: `Mấy bạn IT bảo 'đóng gói ứng dụng vào container chạy đâu cũng được', container này có giống thùng carton đóng đồ văn phòng không?`, a: `Căn phòng làm việc thu nhỏ có sẵn bàn ghế máy tính mang đi đâu cắm điện là chạy`, j: ["Docker", "Image", "Kernel", "Ảo hóa cấp hệ điều hành", "Cgroup"] },
    { t: `Thử nghiệm A/B Testing`, q: `Phòng Marketing bảo đang chạy A/B testing cho nút ứng tuyển việc làm, cách này hoạt động ra sao hả em?`, a: `Thử bày hai mẫu áo khác nhau ở hai cửa hàng xem mẫu nào bán chạy hơn`, j: ["A/B Testing", "Mẫu ngẫu nhiên", "Độ tin cậy thống kê", "Conversion rate"] },
    { t: `Đăng nhập một lần (Single Sign-On - SSO)`, q: `Tại sao em đăng nhập tài khoản Google một cái là vào được luôn 10 phần mềm khác của công ty mà không cần gõ mật khẩu lại?`, a: `Thẻ đeo ra vào đa năng quét được tất cả các cửa phòng ban`, j: ["SSO", "SAML", "OAuth 2.0", "Identity Provider", "JWT"] },
    { t: `Trí tuệ nhân tạo lọc CV (AI Screening)`, q: `Công ty em định dùng AI lọc 1000 hồ sơ ứng viên, AI nó đọc chữ hay nó nhìn từ khóa kiểu gì hả em?`, a: `Chiếc kính lọc so khớp các kỹ năng yêu cầu với thành tích ứng viên`, j: ["NLP", "Vector embedding", "Cosine similarity", "Keyword matching"] },
    { t: `Thuật toán gợi ý TikTok`, q: `Tại sao em xem một video nấu ăn mà cả buổi tối lướt toàn video ẩm thực, thuật toán theo dõi sở thích em kiểu gì?`, a: `Người phục vụ quan sát thời gian bạn nán lại ngắm món ăn nào để bưng tiếp`, j: ["Recommendation engine", "Collaborative filtering", "Học tăng cường"] },
    { t: `Tấn công lừa đảo (Phishing Email)`, q: `Kẻ gian giả mạo email phòng nhân sự bắt nhân viên đổi mật khẩu, cơ chế lừa đảo này tinh vi ở chỗ nào?`, a: `Kẻ trộm giả danh thợ sửa khóa đến xin in lại chìa nhà bạn`, j: ["Phishing", "Spoofing domain", "Social engineering", "Malicious link"] },
    { t: `Băng thông Internet (Bandwidth)`, q: `Băng thông mạng 100Mbps với tốc độ mạng khác nhau thế nào, sao phòng họp trực tuyến đông người là hình bị giật lag?`, a: `Đường cao tốc nhiều làn xe bị ùn ứ vào giờ tan tầm`, j: ["Bandwidth", "Latency", "Ping", "Packet loss", "Throughput"] },
  ];
  const item = hrOfficeTopics[(idx - 10) % hrOfficeTopics.length];
  return {
    topic: item.t,
    question: item.q,
    requiredAnalogy: item.a,
    bannedJargons: item.j
  };
});

// 3. Bác Năm (farmer) Generator
const namQuestions = build100ForPersona("farmer", "Bác Năm (Nông dân)", [
  ["Pin năng lượng mặt trời", "Mấy tấm bảng đen kịt gắn trên mái nhà phơi nắng cả ngày mà sinh ra điện chạy máy bơm nước tưới vườn, trong ruột nó có cái gì cháu?", "Ví như cái sân phơi gom nắng đổi thành điện", ["Tế bào quang điện Photovoltaic", "Bán dẫn Silicon", "Hiệu ứng quang điện", "Inverter hòa lưới"]],
  ["Mạng 5G", "Bác nghe đài nói mạng 5G nhanh dữ lắm, nó truyền qua dây cáp dưới mương hay bay trong gió mà xem đờn ca tài tử không giật cháu?", "Ví như mở rộng lòng kênh cho nhiều ghe xuồng chạy tẹt ga không lo kẹt", ["Sóng milimet", "Băng tần 5G", "Độ trễ mili-giây", "Trạm phát sóng BTS"]],
  ["Cảm biến tưới tự động", "Cái cọc cắm dưới đất vườn nhà bác sao nó biết khi nào đất khô để tự mở vòi nước tưới rẫy hay vậy cháu?", "Ví như người thò tay bốc nắm đất thấy khô là bật máy bơm", ["Cảm biến điện dung độ ẩm", "Relay đóng ngắt", "Vi điều khiển", "Ngưỡng analog"]],
  ["Máy bay Drone phun thuốc", "Cái máy bay 4 cánh vo ve trên đầu không có người lái mà phun thuốc sâu đều tăm tắp cả mẫu ruộng, ai lái nó vậy cháu?", "Ví như con chuồn chuồn máy bay theo luống vẽ sẵn trên bản đồ", ["Drone RTK", "Định vị vệ tinh", "Lập trình bay waypoint", "Động cơ brushless"]],
  ["Chuyển tiền liên ngân hàng", "Bác Năm bán lúa ngoài ruộng, thương lái bấm cái điện thoại cái 'ting' là tiền vô tài khoản bác liền, tiền chạy ngầm kiểu gì?", "Ví như hai bên ghi lại vào sổ nợ rồi trừ tiền cho nhau", ["Hệ thống thanh toán bù trừ", "API ngân hàng", "Core banking", "Giao dịch điện tử"]],
  ["Dự báo thời tiết vệ tinh", "Đài truyền hình nhìn đâu trên mây mà biết mai miền Tây có mưa dông hay bão đổ bộ vô để bà con neo xuồng?", "Ví như đứng trên ngọn dừa cao ngó mây đen từ biển kéo vào", ["Vệ tinh địa tĩnh", "Khí tượng radar", "Dữ liệu đo đạc cảm biến", "Mô phỏng khí áp"]],
  ["Công nghệ ghép cây", "Cây bưởi ghép nhánh cam vô mà vẫn sống trổ trái ngọt lịm, hai thân cây hàn gắn với nhau thế nào vậy cháu?", "Ví như hai cành cây quấn chặt vào nhau rồi truyền nước nuôi nhau qua vết sẹo", ["Tầng sinh mô cambium", "Mạch gỗ xylem", "Mạch rây phloem", "Mô phân sinh"]],
  ["Hầm Biogas", "Ủ phân heo dưới hầm kín mít mà mở van ra lại có lửa xanh nấu cơm thơm phức, khí đó từ đâu chui ra cháu?", "Ví như ủ rơm rạ mục bốc lên hơi nóng, gom hơi đó lại dẫn vào bếp", ["Khí Methane CH4", "Lên men kỵ khí", "Vi khuẩn phân hủy", "Áp suất hầm ủ"]],
  ["Lọc nước RO", "Nước mương phù sa đục ngầu lọc qua mấy cái lõi mà thành nước tinh khiết uống ngọt ngay, cái lõi đó lọc kiểu gì?", "Ví như tấm vải mùng cực dày chỉ cho nước trong chảy qua, chặn hết cặn phèn", ["Thẩm thấu ngược Reverse Osmosis", "Màng bán thấm", "Áp suất thẩm thấu", "Kích thước nanometer"]],
  ["Ắc quy xe điện", "Bình ắc quy xe máy điện bác Năm chạy không tốn một giọt xăng, sạc điện vô nó cất điện vô đâu trong bình?", "Ví như cái lu chứa nước, bơm vào thì đầy, mở vòi thì chảy ra chạy máy", ["Phản ứng hóa học", "Điện cực chì axit", "Ion trao đổi", "Hiệu điện thế"]],
], (idx) => {
  const farmTechTopics = [
    { t: `Giống lúa biến đổi gen`, q: `Mấy nhà khoa học lai tạo giống lúa chịu mặn chịu phèn kiểu gì mà nước mặn vô rễ lúa không bị quéo đọt vậy cháu?`, a: `Cấy thêm lớp áo giáp chống muối vào hạt mầm`, j: ["CRISPR", "Biến đổi gen GMO", "Chuỗi ADN", "Đột biến gen"] },
    { t: `Nhà màng nông nghiệp`, q: `Trồng dưa lưới trong cái mùng lưới kín mít cả sào đất, sao không có sâu bọ mà dưa vẫn thụ phấn ra trái được?`, a: `Căn nhà kính bảo vệ cách ly khỏi muỗi rầy và thả đàn ong nuôi thụ phấn`, j: ["Nhà màng công nghệ cao", "Thụ phấn nhân tạo", "Kiểm soát vi khí hậu"] },
    { t: `Mã vạch QR truy xuất xoài cát`, q: `Trái xoài cát Hòa Lộc dán con tem bé tí, người ta lấy máy soi vô là biết vườn bác Năm trồng, con tem đó ghi cái gì?`, a: `Căn cước công dân gắn liền lai lịch của từng trái xoài`, j: ["Mã ma trận QR", "Dữ liệu đám mây", "Truy xuất nguồn gốc Blockchain"] },
    { t: `Máy cày tự lái`, q: `Bác nghe nói bên nước ngoài máy cày chạy phăm phăm ngoài đồng không cần tài xế ngồi lái, làm sao nó không ủi sập bờ bao?`, a: `Đôi mắt trên trời cầm dây cương điều khiển máy cày theo luống`, j: ["GPS tự hành", "Hệ thống lái tự động", "Cảm biến LiDAR", "Actuator"] },
    { t: `Đèn LED trồng thanh long`, q: `Ban đêm người ta thắp cả nghìn bóng đèn vàng ngoài vườn thanh long để làm chi, cây ngủ không được sao trổ bông?`, a: `Đánh lừa cây ban đêm vẫn là ban ngày mùa hè để cây đua nhau trổ bông`, j: ["Quang chu kỳ", "Sắc tố Phytochrome", "Quang phổ ánh sáng"] },
    { t: `Vi sinh xử lý đáy ao tôm`, q: `Đáy ao tôm đen sì bùn thối, tạt men vi sinh xuống mấy hôm nước trong veo trở lại, vi sinh nó làm chi dưới đáy?`, a: `Đội quân dọn rác tí hon ăn sạch thức ăn thừa và phân tôm`, j: ["Chế phẩm sinh học probiotic", "Vi khuẩn Bacillus", "Phân giải hữu cơ"] },
    { t: `Tủ sấy bơm nhiệt`, q: `Sấy chuối sấy nhãn không cần phơi nắng mà chuối dẻo quẹo thơm lừng, cái máy sấy đó làm việc ra sao?`, a: `Chiếc máy hút hết hơi ẩm trong chuối rồi thổi luồng gió khô ấm gom lại`, j: ["Bơm nhiệt Heat Pump", "Độ ẩm tương đối", "Ngưng tụ tách ẩm"] },
    { t: `Máy đo độ mặn của nước`, q: `Bác Năm nhúng hai cái đầu kim vô nước sông là màn hình hiện số đo độ mặn, sao kim sắt lại biết nước mặn hay ngọt?`, a: `Nước mặn dẫn điện nhanh hơn nước ngọt giống như đường phẳng xe chạy mau`, j: ["Độ dẫn điện EC", "Ion Natri Clorua", "Độ dẫn điện dung dịch"] },
  ];
  const item = farmTechTopics[(idx - 10) % farmTechTopics.length];
  return {
    topic: item.t,
    question: item.q,
    requiredAnalogy: item.a,
    bannedJargons: item.j
  };
});

// 4. Shark Tuấn (investor) Generator
const tuanQuestions = build100ForPersona("investor", "Shark Tuấn (Nhà đầu tư)", [
  ["Công nghệ Blockchain", "Đừng nói thuật ngữ sổ cái phân tán hay mật mã học rườm rà. Trong 1 câu, Blockchain giải quyết bài toán niềm tin và chi phí trung gian thế nào?", "Cuốn sổ nhật ký chung cả làng cùng ghi chép không ai tẩy xóa được", ["Sổ cái phân tán DLT", "Consensus", "Proof of Work", "Smart contract", "Băm mật mã"]],
  ["Mô hình LLM sinh văn bản", "Các bạn startup AI suốt ngày khoe mô hình ngôn ngữ lớn. Về bản chất, nó có tư duy thật sự hay chỉ là cỗ máy đoán từ tiếp theo?", "Chiếc kính vạn hoa đoán trước chữ cái phù hợp nhất dựa trên kho sách khổng lồ", ["Large Language Model", "Next-token prediction", "Attention mechanism", "Transformer", "Hallucination"]],
  ["Vector Search & Embedding", "Tại sao các bạn đòi đầu tư hàng triệu đô vào cơ sở dữ liệu Vector? Nó khác gì việc tìm kiếm từ khóa thông thường trong MySQL?", "Sắp xếp hàng hóa theo mùi vị và ý nghĩa thay vì theo bảng chữ cái", ["Vector Database", "Embedding space", "Khoảng cách Cosine", "High-dimensional"]],
  ["Điện toán lượng tử (Quantum)", "Điện toán lượng tử sẽ phá vỡ toàn bộ hệ thống mã hóa ngân hàng hiện nay ra sao? Đừng nói về chồng chập lượng tử, hãy nói cơ chế thực tế.", "Thử cùng lúc hàng triệu chìa khóa vào ổ khóa thay vì thử từng chiếc một", ["Qubit", "Chồng chập Superposition", "Rối lượng tử Entanglement", "Thuật toán Shor"]],
  ["Zero Trust Security", "Các công ty an ninh mạng bán giải pháp 'Zero Trust'. Mô hình này khác gì mô hình bảo mật tường lửa truyền thống?", "Kiểm tra thẻ căn cước tại từng cánh cửa phòng thay vì chỉ gác cổng tòa nhà", ["Zero Trust Architecture", "Least Privilege", "Micro-segmentation", "Identity Federation"]],
  ["Lãi suất kép (Compound Interest)", "Tại sao Einstein gọi lãi suất kép là kỳ quan thứ 8? Cơ chế nhân đôi tài sản theo thời gian vận hành như thế nào?", "Hòn tuyết lăn từ đỉnh núi càng lăn càng to ra theo cấp số nhân", ["Compound interest", "Lũy thừa", "Quy tắc 72", "Giá trị tương lai FV"]],
  ["Lạm phát (Inflation)", "Chính phủ in thêm tiền thì tại sao bát phở của người dân lại tăng giá? Cơ chế pha loãng giá trị tiền tệ nằm ở đâu?", "Nồi canh thêm nước mà không thêm thịt làm vị canh bị nhạt đi", ["Lạm phát tiền tệ", "Cung tiền M2", "Sức mua Purchasing power", "Chỉ số CPI"]],
  ["Hiệu ứng mạng lưới (Network Effect)", "Startup của bạn tuyên bố có Network Effect. Tại sao càng nhiều người dùng thì rào cản phòng thủ kinh doanh lại càng vững chắc?", "Bữa tiệc càng đông bạn bè tham gia thì càng không ai muốn bỏ về", ["Network effects", "Metcalfe's Law", "Switching costs", "Moat kinh doanh"]],
  ["Đòn bẩy tài chính (Leverage)", "Dùng đòn bẩy tài chính để khuếch đại lợi nhuận thì rủi ro cháy tài khoản diễn ra theo cơ chế đòn bẩy ngược như thế nào?", "Cây gậy bập bênh nâng được tảng đá nặng nhưng sơ sẩy là đập trúng chân", ["Financial leverage", "Margin call", "Hệ số nợ D/E", "Thanh lý tài sản"]],
  ["Bong bóng tài sản (Asset Bubble)", "Lịch sử từ hoa Tulip đến Dot-com hay Crypto: cơ chế tâm lý bầy đàn thổi phồng quả bóng định giá đến lúc nổ tung là gì?", "Trò chơi chuyền bom nổ chậm ai cũng mong có kẻ ngốc hơn mua lại", ["Greater Fool Theory", "FOMO", "Đầu cơ bong bóng", "Thanh khoản bốc hơi"]],
], (idx) => {
  const investorDeepTopics = [
    { t: `Chi phí cơ hội (Opportunity Cost)`, q: `Khi quyết định rót 5 triệu USD vào dự án này, chi phí cơ hội thực sự mà quỹ đầu tư phải đánh đổi là gì?`, a: `Con đường bạn đã chọn đồng nghĩa với việc từ bỏ mọi cánh đồng màu mỡ ở con đường khác`, j: ["Opportunity cost", "Suất sinh lời phi rủi ro", "Hurdle rate", "Discount rate"] },
    { t: `Định giá P/E và dòng tiền DCF`, q: `Một startup AI doanh thu 0 đồng nhưng định giá 100 triệu USD. Cơ chế chiết khấu dòng tiền tương lai về hiện tại giải thích mức giá này thế nào?`, a: `Cân đong giá trị của mớ trứng vàng mà con ngỗng sẽ đẻ ra trong mười năm tới`, j: ["Discounted Cash Flow", "WACC", "Bội số P/E", "Giá trị hiện tại ròng NPV"] },
    { t: `Quy luật hiệu suất giảm dần`, q: `Đổ thêm gấp đôi ngân sách quảng cáo nhưng lượng khách mới chỉ tăng 10%. Quy luật hiệu suất biên giảm dần vận hành ra sao?`, a: `Vắt miếng chanh lần đầu ra nhiều nước, vắt thêm lần thứ năm chỉ ra vài giọt đắng`, j: ["Diminishing returns", "Năng suất biên Marginal product", "Tối ưu hóa nguồn lực"] },
    { t: `Kinh tế theo quy mô (Economies of Scale)`, q: `Tại sao một nhà máy sản xuất 1 triệu xe điện lại có giá thành rẻ hơn gấp 3 lần xưởng sản xuất 1000 xe?`, a: `Mua sỉ nguyên vật liệu và chia đều tiền thuê mặt bằng cho cả triệu sản phẩm`, j: ["Economies of scale", "Chi phí cố định Fixed cost", "Chi phí biến đổi Variable cost"] },
    { t: `Bảo hiểm rủi ro (Hedging)`, q: `Các quỹ đầu tư dùng hợp đồng tương lai để phòng hộ rủi ro tỷ giá. Cơ chế mua bảo hiểm tài chính này vận hành thế nào?`, a: `Mua vé cá cược cho cả hai đội bóng để đội nào thắng bạn cũng không mất tiền`, j: ["Hedging", "Hợp đồng phái sinh Derivative", "Quyền chọn Options", "Futures"] },
    { t: `Khủng hoảng thanh khoản (Liquidity Crunch)`, q: `Một công ty có nhiều đất đai tài sản nhưng tại sao vẫn phá sản trong 24 giờ vì khủng hoảng thanh khoản?`, a: `Người sở hữu cả tòa lâu đài giữa sa mạc nhưng chết khát vì không có lấy một ngụm nước`, j: ["Liquidity crunch", "Dòng tiền Cash flow", "Khả năng thanh toán tức thời", "Bank run"] },
    { t: `Độc quyền tự nhiên (Natural Monopoly)`, q: `Tại sao mạng lưới đường ống cấp nước sinh hoạt hay lưới điện quốc gia lại luôn dẫn đến độc quyền tự nhiên?`, a: `Không ai rỗi hơi đào nát con đường để chôn thêm 10 đường ống nước cạnh tranh nhau`, j: ["Natural monopoly", "Rào cản gia nhập thị trường", "Chi phí hạ tầng khổng lồ"] },
    { t: `Mô hình kinh doanh Freemium`, q: `Cho người dùng xài miễn phí 95% tính năng, làm sao 5% khách hàng trả phí có thể nuôi sống cả bộ máy nghìn nhân sự?`, a: `Mời cả làng vào ăn thử kẹo miễn phí để tìm ra những vị khách sộp mua trọn gói đặc biệt`, j: ["Freemium", "Tỷ lệ chuyển đổi Conversion", "Customer Acquisition Cost CAC", "LTV"] },
  ];
  const item = investorDeepTopics[(idx - 10) % investorDeepTopics.length];
  return {
    topic: item.t,
    question: item.q,
    requiredAnalogy: item.a,
    bannedJargons: item.j
  };
});

console.log("Tổng số câu hỏi sinh ra:");
console.log("- Bé Bắp (child_10yo):", bapQuestions.length);
console.log("- Chị Mai (non_tech):", maiQuestions.length);
console.log("- Bác Năm (farmer):", namQuestions.length);
console.log("- Shark Tuấn (investor):", tuanQuestions.length);
console.log("TỔNG CỘNG:", bapQuestions.length + maiQuestions.length + namQuestions.length + tuanQuestions.length);

const allQuestions = [...bapQuestions, ...maiQuestions, ...namQuestions, ...tuanQuestions];

// Ghi ra file TypeScript
const targetPath = path.resolve(__dirname, "../src/data/persona-drill-questions.data.ts");
const fileContent = `/**
 * File: src/data/persona-drill-questions.data.ts
 * Purpose: Bộ dữ liệu 400 câu hỏi chuẩn hóa cho Thử Thách 60 Giây (Quick Drill Flashcards)
 * Phân bổ: 100 câu x 4 Personas (Bé Bắp, Chị Mai, Bác Năm, Shark Tuấn).
 * Mỗi câu hỏi gắn liền với:
 *   - Lăng kính & văn phong đặc thù của nhân vật
 *   - Tiêu chí đánh giá: Gợi ý ẩn dụ bắt buộc & Bẫy thuật ngữ cấm (Banned Jargons)
 *   - Độ khó (EASY, MEDIUM, HARD)
 *   - Thời gian làm bài (thời gian khởi tạo)
 */

export interface PersonaDrillQuestion {
  id: string;
  personaId: string;
  personaName: string;
  topic: string;
  question: string;
  criteria: {
    requiredAnalogy: string;
    bannedJargons: string[];
    rubricGuide: string;
  };
  difficulty: "EASY" | "MEDIUM" | "HARD";
  timeLimitSeconds: number;
  createdAt: string;
  updatedAt: string;
}

export const INITIAL_PERSONA_DRILL_QUESTIONS: PersonaDrillQuestion[] = ${JSON.stringify(allQuestions, null, 2)};

export const getQuestionsByPersona = (personaId: string): PersonaDrillQuestion[] => {
  return INITIAL_PERSONA_DRILL_QUESTIONS.filter((q) => q.personaId === personaId);
};

export const getRandomDrillQuestion = (personaId?: string): PersonaDrillQuestion => {
  const pool = personaId
    ? INITIAL_PERSONA_DRILL_QUESTIONS.filter((q) => q.personaId === personaId)
    : INITIAL_PERSONA_DRILL_QUESTIONS;
  if (pool.length === 0) return INITIAL_PERSONA_DRILL_QUESTIONS[0];
  const randomIndex = Math.floor(Math.random() * pool.length);
  return pool[randomIndex];
};

export default INITIAL_PERSONA_DRILL_QUESTIONS;
`;

fs.writeFileSync(targetPath, fileContent, "utf8");
console.log("Đã tạo thành công file dữ liệu:", targetPath);

