import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Copy, RotateCcw, Clipboard } from "lucide-react";
import PhraseInput from "@/components/PhraseInput";

export default function Home() {
  const [phraseCount, setPhraseCount] = useState<number>(3);
  const [inputValue, setInputValue] = useState<string>("3");
  const [phrases, setPhrases] = useState<string[]>(Array(3).fill(""));
  const { toast } = useToast();

  const updatePhraseCount = (count: number) => {
    const validCount = Math.max(1, Math.min(50, count));
    setPhraseCount(validCount);
    setInputValue(String(validCount));
    
    const newPhrases = Array(validCount).fill("");
    phrases.forEach((phrase, index) => {
      if (index < validCount) {
        newPhrases[index] = phrase;
      }
    });
    setPhrases(newPhrases);
  };

  const handleInputChange = (value: string) => {
    setInputValue(value);
    const num = parseInt(value, 10);
    if (!isNaN(num) && num >= 1 && num <= 50) {
      updatePhraseCount(num);
    }
  };

  const handleInputBlur = () => {
    const num = parseInt(inputValue, 10);
    if (isNaN(num) || num < 1) {
      setInputValue("1");
      updatePhraseCount(1);
    } else if (num > 50) {
      setInputValue("50");
      updatePhraseCount(50);
    }
  };

  const handlePhraseChange = (index: number, value: string) => {
    const newPhrases = [...phrases];
    newPhrases[index] = value;
    setPhrases(newPhrases);
  };

  const handleCopyAll = async () => {
    const filledPhrases = phrases.filter(phrase => phrase.trim() !== "");
    
    if (filledPhrases.length === 0) {
      toast({
        title: "복사 실패",
        description: "복사할 문구가 없습니다.",
        variant: "destructive",
      });
      return;
    }

    const textToCopy = filledPhrases.join("\n");
    
    try {
      await navigator.clipboard.writeText(textToCopy);
      toast({
        title: "복사 완료",
        description: `${filledPhrases.length}개의 문구가 복사되었습니다.`,
      });
    } catch (err) {
      toast({
        title: "복사 실패",
        description: "클립보드 접근 권한을 확인해주세요.",
        variant: "destructive",
      });
    }
  };

  const handleReset = () => {
    setPhrases(Array(phraseCount).fill(""));
    toast({
      title: "초기화 완료",
      description: "모든 문구가 삭제되었습니다.",
    });
  };

  const filledCount = phrases.filter(p => p.trim() !== "").length;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-3xl mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-12">
        <div className="space-y-8">
          <header className="text-center space-y-2">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Clipboard className="w-8 h-8 text-primary" />
              <h1 className="text-2xl md:text-3xl font-bold" data-testid="text-title">
                문구 복사 도구
              </h1>
            </div>
            <p className="text-base text-muted-foreground">
              여러 개의 문구를 입력하고 한 번에 복사하세요
            </p>
          </header>

          <Card className="p-4 md:p-6">
            <div className="space-y-3">
              <Label htmlFor="phrase-count" className="text-lg font-semibold">
                문구 개수
              </Label>
              <div className="flex gap-3 items-center">
                <Input
                  id="phrase-count"
                  type="text"
                  inputMode="numeric"
                  value={inputValue}
                  onChange={(e) => handleInputChange(e.target.value)}
                  onBlur={handleInputBlur}
                  className="max-w-[120px] text-base"
                  data-testid="input-count"
                  placeholder="1-50"
                />
                <span className="text-sm text-muted-foreground">
                  최대 50개까지 설정 가능
                </span>
              </div>
            </div>
          </Card>

          {phraseCount > 0 && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold" data-testid="text-phrases-header">
                  문구 입력 ({filledCount}/{phraseCount})
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {phrases.map((phrase, index) => (
                  <Card key={index} className="p-4">
                    <PhraseInput
                      index={index}
                      value={phrase}
                      onChange={(value) => handlePhraseChange(index, value)}
                      maxLength={20}
                    />
                  </Card>
                ))}
              </div>
            </div>
          )}

          <div className="sticky bottom-0 pt-4 pb-2 bg-background/95 backdrop-blur-sm">
            <div className="flex flex-col md:flex-row gap-3 w-full">
              <Button
                onClick={handleCopyAll}
                size="lg"
                className="flex-1 gap-2"
                data-testid="button-copy-all"
              >
                <Copy className="w-4 h-4" />
                전체 복사
              </Button>
              <Button
                onClick={handleReset}
                variant="outline"
                size="lg"
                className="gap-2"
                data-testid="button-reset"
              >
                <RotateCcw className="w-4 h-4" />
                초기화
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
