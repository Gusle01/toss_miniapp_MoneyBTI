import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Badge, Button, GridList, ListHeader, Post, Skeleton } from '@toss/tds-mobile';
import { colors } from '@toss/tds-colors';

export default function Home() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 450);
    return () => window.clearTimeout(timer);
  }, []);


  return (
    <div
      className="flex min-h-screen flex-col px-6 py-6"
      style={{ backgroundColor: colors.background }}
    >
      <div className="flex flex-col gap-2">
        <Badge size="small" color="blue" variant="weak" className="home-badge">
          소비 성향 테스트
        </Badge>
        <Post.H1 typography="t1" fontWeight="bold" color={colors.grey900}>
          나의 소비 성향을{' '}
          <img
            src="https://static.toss.im/2d-emojis/png/4x/u1F4B8.png"
            alt="돈"
            width={28}
            height={28}
            style={{ verticalAlign: 'text-bottom' }}
          />
          <br />
          간단히 알아볼까요?
        </Post.H1>
        <Post.Paragraph typography="t5" color={colors.grey700}>
          8개의 질문으로 나만의 머니 MBTI를 확인할 수 있어요.
        </Post.Paragraph>
      </div>

      <div className="mt-6 rounded-3xl p-6" style={{ backgroundColor: colors.grey50 }}>
        <div className="flex items-center justify-between">
          <div>
            <Post.H4 typography="t4" fontWeight="bold" color={colors.grey900}>
              테스트 진행 안내
            </Post.H4>
            <Post.Paragraph typography="t7" color={colors.grey600}>
              약 1분 소요
            </Post.Paragraph>
          </div>
        </div>
        <div className="mt-4 flex flex-col gap-2 text-sm" style={{ color: colors.grey600 }}>
          <span className="home-bullet">• 망설임 없이 지금의 선택을 골라요.</span>
          <span className="home-bullet">• 결과를 E / I 타입으로 나눠요.</span>
          <span className="home-bullet">• 테스트는 언제든 다시 할 수 있어요.</span>
        </div>
      </div>

      <div className="mt-6">
        <ListHeader
          title={
            <ListHeader.TitleParagraph typography="t5" color={colors.grey800} fontWeight="bold">
              이런 분에게 추천해요
            </ListHeader.TitleParagraph>
          }
        />
        <div className="mt-3">
          {isLoading ? (
            <div className="flex flex-col gap-3">
              <Skeleton height={56} style={{ borderRadius: 20 }} />
              <Skeleton height={56} style={{ borderRadius: 20 }} />
              <Skeleton height={56} style={{ borderRadius: 20 }} />
            </div>
          ) : (
            <GridList>
              <GridList.Item
                image={
                  <img
                    src="https://static.toss.im/2d-emojis/png/4x/u1F50D.png"
                    alt="탐색"
                    width={28}
                    height={28}
                  />
                }
              >
                소비 성향을<br />
                쉽게 알고 싶은 분
              </GridList.Item>
              <GridList.Item
                image={
                  <img
                    src="https://static.toss.im/2d-emojis/png/4x/u1F91D.png"
                    alt="공유"
                    width={28}
                    height={28}
                  />
                }
              >
                친구들과<br />
                재미있게 공유할 분
              </GridList.Item>
              <GridList.Item
                image={
                  <img
                    src="https://static.toss.im/2d-emojis/png/4x/u1F4C8.png"
                    alt="흐름"
                    width={28}
                    height={28}
                  />
                }
              >
                지출 흐름을<br />
                한눈에 보고 싶은 분
              </GridList.Item>
            </GridList>
          )}
        </div>
      </div>

      <div className="mt-auto pt-6">
        <Button
          onClick={() => navigate('/question')}
          display="full"
          size="xlarge"
          color="primary"
          variant="fill"
          style={{
            boxShadow: `0 12px 24px ${colors.blue100}`,
          }}
        >
          테스트 시작하기
        </Button>
        <div className="mt-4 text-center">
          <Post.Paragraph typography="t7" color={colors.grey400}>
            시작하면 곧바로 질문이 표시돼요.
          </Post.Paragraph>
        </div>
      </div>
    </div>
  );
}
