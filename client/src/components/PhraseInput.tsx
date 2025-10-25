import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";

interface PhraseInputProps {
  index: number;
  value: string;
  onChange: (value: string) => void;
  maxLength?: number;
}

export default function PhraseInput({ 
  index, 
  value, 
  onChange, 
  maxLength = 20 
}: PhraseInputProps) {
  const currentLength = value.length;
  const isNearLimit = currentLength >= maxLength - 2;
  const isAtLimit = currentLength >= maxLength;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <Label htmlFor={`phrase-${index}`} className="text-sm font-medium">
          <Badge variant="secondary" className="font-semibold">
            {index + 1}
          </Badge>
        </Label>
        <span 
          className={`font-mono text-xs transition-colors ${
            isAtLimit 
              ? 'text-destructive font-semibold' 
              : isNearLimit 
              ? 'text-primary font-medium' 
              : 'text-muted-foreground'
          }`}
          data-testid={`text-counter-${index}`}
        >
          {currentLength}/{maxLength}
        </span>
      </div>
      <Textarea
        id={`phrase-${index}`}
        value={value}
        onChange={(e) => {
          if (e.target.value.length <= maxLength) {
            onChange(e.target.value);
          }
        }}
        placeholder="문구를 입력하세요"
        className="resize-none text-base min-h-[80px]"
        data-testid={`input-phrase-${index}`}
      />
    </div>
  );
}
