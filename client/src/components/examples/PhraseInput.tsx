import { useState } from "react";
import PhraseInput from "../PhraseInput";

export default function PhraseInputExample() {
  const [value, setValue] = useState("예시 문구입니다");

  return (
    <div className="p-6 max-w-md">
      <PhraseInput
        index={0}
        value={value}
        onChange={setValue}
        maxLength={20}
      />
    </div>
  );
}
