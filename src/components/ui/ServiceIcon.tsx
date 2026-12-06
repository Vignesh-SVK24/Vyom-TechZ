import React from "react";
import {
  Bot,
  Box,
  Brain,
  Code2,
  Globe,
  Monitor,
  Smartphone,
} from "lucide-react";
import type { ServiceIconName } from "@/data/services";

export function ServiceIcon({
  name,
  className = "h-5 w-5",
}: {
  name: ServiceIconName;
  className?: string;
}) {
  switch (name) {
    case "globe":
      return <Globe className={className} />;
    case "monitor":
      return <Monitor className={className} />;
    case "smartphone":
      return <Smartphone className={className} />;
    case "brain":
      return <Brain className={className} />;
    case "bot":
      return <Bot className={className} />;
    case "code":
      return <Code2 className={className} />;
    case "box":
      return <Box className={className} />;
  }
}
