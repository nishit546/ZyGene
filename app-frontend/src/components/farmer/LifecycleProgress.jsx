import React from "react";
import CropLifecycleProgress from "../ui/CropLifecycleProgress";

/**
 * Re-export of LifecycleProgress for farmer components.
 */
export function LifecycleProgress(props) {
  return <CropLifecycleProgress {...props} />;
}

export default LifecycleProgress;
