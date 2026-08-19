import { useEffect } from "react";

function useEnterKey(callback) {
  useEffect(() => {
    function handleEnter(e) {
      if (e.key === "Enter") {
        callback();
      }
    }

    document.addEventListener("keydown", handleEnter);
    return () => document.removeEventListener("keydown", handleEnter);
  }, [callback]);
}

export default useEnterKey;