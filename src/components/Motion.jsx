"use client";
import { MotionConfig } from "motion/react";
export default function Motion({ children }) { return <MotionConfig reducedMotion="user">{children}</MotionConfig>; }
