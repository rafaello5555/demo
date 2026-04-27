import { useState } from 'react';
import { useNavigate } from 'react-router';
import { questions } from '../data/questions';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Progress } from '../components/ui/progress';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { Label } from '../components/ui/label';
import { Input } from '../components/ui/input';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export function Assessment() {
  const navigate = useNavigate();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
  const isLastQuestion = currentQuestionIndex === questions.length - 1;
  const hasAnswer = answers[currentQuestion.id];

  const handleAnswer = (value: string) => {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: value,
    }));
  };

  const handleNext = () => {
    if (isLastQuestion) {
      const pillarWeights = {
        revenue: 30,
        pillar2: 25,
        pillar3: 20,
        pillar4: 15,
        capital: 10,
      };

      const pillarScores: Record<string, { score: number; max: number; weighted: number }> = {};

      Object.keys(pillarWeights).forEach((pillar) => {
        let userScore = 0;
        let maxScore = 0;

        questions.forEach((q) => {
          if (q.category === pillar && q.options) {
            const answer = answers[q.id];
            if (answer) {
              const option = q.options.find((opt) => opt.value === answer);
              if (option) {
                userScore += option.score;
              }
            }
            maxScore += Math.max(...q.options.map((opt) => opt.score));
          }
        });

        const weight = pillarWeights[pillar as keyof typeof pillarWeights];
        const weightedScore = maxScore > 0 ? (userScore / maxScore) * weight : 0;

        pillarScores[pillar] = {
          score: userScore,
          max: maxScore,
          weighted: weightedScore,
        };
      });

      const totalWeightedScore = Object.values(pillarScores).reduce(
        (sum, pillar) => sum + pillar.weighted,
        0
      );

      const percentage = Math.round(totalWeightedScore);

      navigate(
        `/payment?percentage=${percentage}&` +
        `pillar1=${Math.round(pillarScores.revenue.weighted)}&` +
        `pillar2=${Math.round(pillarScores.pillar2.weighted)}&` +
        `pillar3=${Math.round(pillarScores.pillar3.weighted)}&` +
        `pillar4=${Math.round(pillarScores.pillar4.weighted)}&` +
        `pillar5=${Math.round(pillarScores.capital.weighted)}`
      );
    } else {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  };


  const handlePrevious = () => {
    setCurrentQuestionIndex((prev) => Math.max(0, prev - 1));
  };

  const getCategoryLabel = (category: string) => {
    const labels = {
      company: 'Company Information',
      revenue: 'Pillar 1 - Revenue Consistency',
      pillar2: 'Pillar 2 - Margin Clarity',
      pillar3: 'Pillar 3 - Financial Discipline',
      pillar4: 'Pillar 4 - Operational Structure',
      capital: 'Capital Experience & Obligations',
    };
    return labels[category as keyof typeof labels] || category;
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      company: 'bg-gray-100 text-gray-700',
      revenue: 'bg-blue-100 text-blue-700',
      pillar2: 'bg-purple-100 text-purple-700',
      pillar3: 'bg-green-100 text-green-700',
      pillar4: 'bg-yellow-100 text-yellow-700',
      capital: 'bg-orange-100 text-orange-700',
    };
    return colors[category as keyof typeof colors] || 'bg-blue-100 text-blue-700';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <Button
              variant="ghost"
              onClick={() => navigate('/')}
              className="text-gray-600 hover:text-gray-900"
            >
              <ChevronLeft className="mr-2 w-4 h-4" />
              Exit Assessment
            </Button>
            <span className="text-sm font-medium text-gray-600">
              Question {currentQuestionIndex + 1} of {questions.length}
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        <Card className="p-8 mb-6">
          <div className="mb-6">
            <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium mb-4 ${getCategoryColor(currentQuestion.category)}`}>
              {getCategoryLabel(currentQuestion.category)}
            </span>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
              {currentQuestion.question}
            </h2>
          </div>

          {currentQuestion.type === 'radio' ? (
            <RadioGroup
              value={answers[currentQuestion.id] || ''}
              onValueChange={handleAnswer}
              className="space-y-3"
            >
              {currentQuestion.options?.map((option) => (
                <div
                  key={option.value}
                  className="flex items-center space-x-3 p-4 border rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                  onClick={() => handleAnswer(option.value)}
                >
                  <RadioGroupItem value={option.value} id={option.value} />
                  <Label
                    htmlFor={option.value}
                    className="flex-1 cursor-pointer text-base"
                  >
                    {option.label}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          ) : (
            <div className="space-y-2">
              <Label htmlFor={currentQuestion.id} className="text-sm font-medium text-gray-700">
                {currentQuestion.question}
              </Label>
              <Input
                id={currentQuestion.id}
                type={currentQuestion.type === 'year' ? 'number' : currentQuestion.type}
                placeholder={currentQuestion.placeholder}
                value={answers[currentQuestion.id] || ''}
                onChange={(e) => handleAnswer(e.target.value)}
                className="text-base p-4 h-12"
                min={currentQuestion.type === 'year' ? 1900 : undefined}
                max={currentQuestion.type === 'year' ? new Date().getFullYear() : undefined}
              />
            </div>
          )}
        </Card>

        <div className="flex items-center justify-between">
          <Button
            variant="outline"
            onClick={handlePrevious}
            disabled={currentQuestionIndex === 0}
          >
            <ChevronLeft className="mr-2 w-4 h-4" />
            Previous
          </Button>

          <Button
            onClick={handleNext}
            disabled={!hasAnswer}
            size="lg"
            className="px-8"
          >
            {isLastQuestion ? 'See Results' : 'Next'}
            {!isLastQuestion && <ChevronRight className="ml-2 w-4 h-4" />}
          </Button>
        </div>
      </div>
    </div>
  );
}
