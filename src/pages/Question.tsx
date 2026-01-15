import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Post, ProgressBar } from '@toss/tds-mobile';
import { colors } from '@toss/tds-colors';
import { questions } from '../data/questions';

type ScoreMap = {
  E: number;
  I: number;
};

const emojiMap: Record<string, string> = {
  '🍗': 'https://static.toss.im/2d-emojis/png/4x/u1F357.png',
  '🧮': 'https://static.toss.im/2d-emojis/png/4x/u1F9EE.png',
  '🥤': 'https://static.toss.im/2d-emojis/png/4x/u1F964.png',
  '🎁': 'https://static.toss.im/2d-emojis/png/4x/u1F381.png',
  '🔍': 'https://static.toss.im/2d-emojis/png/4x/u1F50D.png',
  '🛒': 'https://static.toss.im/2d-emojis/png/4x/u1F6D2.png',
  '🔎': 'https://static.toss.im/2d-emojis/png/4x/u1F50E.png',
  '☕️': 'https://static.toss.im/2d-emojis/png/4x/u2615.png',
  '🧊': 'https://static.toss.im/2d-emojis/png/4x/u1F9CA.png',
  '🚕': 'https://static.toss.im/2d-emojis/png/4x/u1F695.png',
  '🏃': 'https://static.toss.im/2d-emojis/png/4x/u1F3C3.png',
  '🤷': 'https://static.toss.im/2d-emojis/png/4x/u1F937.png',
  '✂️': 'https://static.toss.im/2d-emojis/png/4x/u2702.png',
  '✨': 'https://static.toss.im/2d-emojis/png/4x/u2728.png',
  '🛏️': 'https://static.toss.im/2d-emojis/png/4x/u1F6CF.png',
  '🔥': 'https://static.toss.im/2d-emojis/png/4x/u1F525.png',
  '💤': 'https://static.toss.im/2d-emojis/png/4x/u1F4A4.png',
  '🧾': 'https://static.toss.im/2d-emojis/png/4x/u1F9FE.png',
  '✈️': 'https://static.toss.im/2d-emojis/png/4x/u2708.png',
  '📊': 'https://static.toss.im/2d-emojis/png/4x/u1F4CA.png',
};

const emojiRegex = new RegExp(
  `(${Object.keys(emojiMap)
    .map((emoji) => emoji.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .join('|')})`,
  'g'
);

const renderAnswerText = (text: string) =>
  text.split('\n').flatMap((line, lineIndex, lines) => {
    const parts = line.split(emojiRegex);
    const nodes = parts.map((part, partIndex) => {
      const src = emojiMap[part];
      if (!src) {
        return <span key={`text-${lineIndex}-${partIndex}`}>{part}</span>;
      }

      return (
        <img
          key={`emoji-${lineIndex}-${partIndex}`}
          src={src}
          alt=""
          width={24}
          height={24}
          style={{ verticalAlign: 'text-bottom' }}
        />
      );
    });

    if (lineIndex === lines.length - 1) {
      return nodes;
    }

    return [...nodes, <br key={`br-${lineIndex}`} />];
  });

export function Question() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [scores, setScores] = useState<ScoreMap>({ E: 0, I: 0 });
  const [selectedTypes, setSelectedTypes] = useState<Array<'E' | 'I'>>([]);

  const totalQuestions = questions.length;
  const currentQuestion = questions[currentStep];
  const progressRatio = totalQuestions > 0 ? (currentStep + 1) / totalQuestions : 0;

  const shuffledAnswers = useMemo(() => {
    if (!currentQuestion) {
      return [];
    }

    const copy = [...currentQuestion.answers];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }, [currentQuestion?.id]);

  const moveToResult = (nextScores: ScoreMap) => {
    const resultType = nextScores.E >= nextScores.I ? 'E' : 'I';
    navigate(`/result/${resultType}`);
  };

  const handleAnswerClick = (type: 'E' | 'I') => {
    const nextScores = {
      ...scores,
      [type]: scores[type] + 1,
    };
    const nextSelected = [...selectedTypes, type];

    const isLast = currentStep >= totalQuestions - 1;
    if (isLast) {
      moveToResult(nextScores);
      return;
    }

    setScores(nextScores);
    setSelectedTypes(nextSelected);
    setCurrentStep((prev) => prev + 1);
  };

  const handleBackClick = () => {
    if (currentStep === 0) {
      navigate('/');
      return;
    }

    setCurrentStep((prev) => prev - 1);
    const previousAnswerType = selectedTypes[selectedTypes.length - 1];
    setSelectedTypes((prev) => prev.slice(0, -1));
    setScores((prevScores) => {
      if (!previousAnswerType) {
        return prevScores;
      }

      return {
        ...prevScores,
        [previousAnswerType]: Math.max(prevScores[previousAnswerType] - 1, 0),
      };
    });
  };

  if (!currentQuestion) {
    return (
      <div
        className="flex min-h-screen items-center justify-center px-6"
        style={{ backgroundColor: colors.background }}
      >
        <div className="text-center">
          <Post.Paragraph typography="t4" color={colors.grey700}>
            질문이 준비되지 않았어요.
          </Post.Paragraph>
          <div className="mt-6">
            <Button
              onClick={() => navigate('/')}
              display="full"
              size="large"
              color="primary"
              variant="fill"
            >
              홈으로 돌아가기
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="flex min-h-screen flex-col px-6 py-8"
      style={{ backgroundColor: colors.background }}
    >
      <div className="flex items-center justify-between">
        <Button
          onClick={handleBackClick}
          size="small"
          color="dark"
          variant="weak"
          display="inline"
        >
          이전
        </Button>
        <Post.Paragraph typography="t6" color={colors.grey600}>
          {currentStep + 1} / {totalQuestions}
        </Post.Paragraph>
      </div>

      <div className="mt-6">
        <ProgressBar
          progress={progressRatio}
          size="normal"
          color={colors.blue400}
          animate
        />
      </div>

      <div className="mt-12">
        <Post.H2 typography="t2" fontWeight="bold" color={colors.grey900}>
          {currentQuestion.title}
        </Post.H2>
      </div>

      <div className="mt-10 flex flex-col gap-4">
        {shuffledAnswers.map((answer, index) => (
          <Button
            key={`${currentQuestion.id}-${index}`}
            onClick={() => handleAnswerClick(answer.type)}
            display="full"
            size="large"
            color="dark"
            variant="weak"
          >
            <span>{renderAnswerText(answer.text)}</span>
          </Button>
        ))}
      </div>

      <div className="mt-auto pt-12">
        <Post.Paragraph typography="t7" color={colors.grey500}>
          선택에 따라 나의 소비 성향이 분석돼요.
        </Post.Paragraph>
      </div>
    </div>
  );
}
