import { cn } from "../../lib/utils";

import {
  AnimatePresence,
  MotionValue,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";

import { useRef, useState } from "react";
import type { FloatingDockItem } from "../../../types/chat";

interface FloatingDockProps {
  items: FloatingDockItem[];
  desktopClassName?: string;
}

export const FloatingDock = ({
  items,
  desktopClassName,
}: FloatingDockProps) => {
  return <FloatingDockDesktop items={items} className={desktopClassName} />;
};

const FloatingDockDesktop = ({
  items,
  className,
}: {
  items: FloatingDockItem[];
  className?: string;
}) => {
  const mouseX = useMotionValue(Infinity);

  return (
    <motion.div
      onMouseMove={(e) => mouseX.set(e.pageX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className={cn(
        "mx-auto hidden h-10 items-end gap-4 rounded-2xl px-5 pb-1 md:flex opacity-90",
        className
      )}
    >
      {items.map((item) => (
        <IconContainer
          key={item.id}
          mouseX={mouseX}
          {...item}
        />
      ))}
    </motion.div>
  );
};

function IconContainer({
  mouseX,
  title,
  icon,
  onClick,
  active,
}: FloatingDockItem & {
  mouseX: MotionValue<number>;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const [hovered, setHovered] = useState(false);

  /* distância do mouse até o centro do ícone */
  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? {
      x: 0,
      width: 0,
    };

    return val - bounds.x - bounds.width / 2;
  });

  /* animações de tamanho */
  const width = useSpring(
    useTransform(distance, [-150, 0, 150], [35, 48, 35]),
    { mass: 0.1, stiffness: 150, damping: 12 }
  );

  const height = useSpring(
    useTransform(distance, [-150, 0, 150], [35, 48, 35]),
    { mass: 0.1, stiffness: 150, damping: 12 }
  );

  const iconSize = useSpring(
    useTransform(distance, [-125, 0, 125], [20, 38, 20]),
    { mass: 0.1, stiffness: 150, damping: 12 }
  );

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onClick}
      style={{ width, height }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        "relative flex aspect-square items-center justify-center rounded-full transition-colors focus:outline-none",
        active
          ? "bg-blue-600 shadow-lg"
          : "bg-[#1b379c] hover:bg-[#2547c7]"
      )}
    >
      {/* TOOLTIP */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 8, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 4, x: "-50%" }}
            className="absolute z-50 -top-8 left-1/2 whitespace-nowrap rounded-md
                       border border-gray-800 bg-black px-2 py-0.5
                       text-xs text-white"
          >
            {title}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ICON */}
      <motion.div
        style={{ width: iconSize, height: iconSize }}
        className="flex items-center justify-center"
      >
        {icon}
      </motion.div>
    </motion.button>
  );
}
