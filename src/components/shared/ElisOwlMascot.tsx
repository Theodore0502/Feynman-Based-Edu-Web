/**
 * File: src/components/shared/ElisOwlMascot.tsx
 * Mục đích: Biểu tượng Logo Linh Vật Cú Mèo Elis (Elis Owl Mascot) chính thức của hệ thống.
 * Hình ảnh đầu cú thông thái đồng bộ sắc nét trên mọi kích thước.
 */

import React from "react";

export interface ElisOwlMascotProps {
  className?: string;
  size?: number;
  alt?: string;
}

export const ElisOwlMascot: React.FC<ElisOwlMascotProps> = ({
  className = "w-6 h-6",
  size,
  alt = "Linh vật Cú Mèo Elis",
}) => {
  return (
    <img
      src="/images/theodore-logo.png"
      alt={alt}
      className={`object-contain select-none shrink-0 ${className}`}
      style={size ? { width: size, height: size } : undefined}
      draggable={false}
    />
  );
};

// Re-export với các tên alias tiện dụng & tương thích ngược
export const EliseCatMascot = ElisOwlMascot;
export const ElisCatMascot = ElisOwlMascot;
export const ElisLogo = ElisOwlMascot;
export const TheodoreOwlLogo = ElisOwlMascot;
export const AppBrandLogo = ElisOwlMascot;
export default ElisOwlMascot;

