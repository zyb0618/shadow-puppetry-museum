import { useId } from "react";

interface LogoMarkProps {
  /** 尺寸（px） */
  size?: number;
  /** 是否用圆形裁切（用于小印章位） */
  rounded?: boolean;
  /** 浮动动画 */
  float?: boolean;
  className?: string;
}

/**
 * 一笔成影 Logo —— 替换原红方块印章
 * 透明背景金色笔触，适配深色国风页面
 */
export default function LogoMark({
  size = 40,
  rounded = false,
  float = false,
  className = "",
}: LogoMarkProps) {
  const id = useId().replace(/:/g, "");
  const clipId = `logo-clip-${id}`;

  const inner = (
    <svg
      width={size}
      height={size}
      viewBox="0 0 1024 1024"
      className="block"
      aria-hidden
    >
      <defs>
        <clipPath id={clipId}>
          {rounded ? (
            <circle cx="512" cy="512" r="512" />
          ) : (
            <rect width="1024" height="1024" rx="0" />
          )}
        </clipPath>
      </defs>
      <image
        href="./images/logo-a.png"
        width="1024"
        height="1024"
        clipPath={`url(#${clipId})`}
        preserveAspectRatio={rounded ? "xMidYMid slice" : "xMidYMid meet"}
      />
    </svg>
  );

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center ${float ? "anim-float" : ""} ${className}`}
      style={{ width: size, height: size }}
    >
      {inner}
    </span>
  );
}
