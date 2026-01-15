import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Asset,
  BoardRow,
  Border,
  BottomInfo,
  BottomSheet,
  Bubble,
  Button,
  Result as TdsResult,
  Post,
} from '@toss/tds-mobile';
import { colors } from '@toss/tds-colors';

export default function Result() {
  const navigate = useNavigate();
  const { type } = useParams<{ type?: 'E' | 'I' }>();
  const [isBottomSheetOpen, setBottomSheetOpen] = useState(false);

  const resultData = {
    E: {
      title: '자유로운 영혼의 소비러',
      description: '돈은 쓰라고 있는 거죠!\n현재의 행복을 중요시하는 당신은\n소비에서 즐거움을 찾는 타입이에요.',
    },
    I: {
      title: '티끌 모아 태산 저축왕',
      description: '미래를 위해 차곡차곡!\n안정적인 자산을 중요시하는 당신은\n통장 잔고가 늘어날 때 행복을 느껴요.',
    },
  };

  // type이 없거나 잘못된 경우 기본값 E 사용
  const data = type && resultData[type] ? resultData[type] : resultData.E;
  const resultIconSrc =
    type === 'I'
      ? 'https://static.toss.im/2d-emojis/png/4x/u1F422.png'
      : 'https://static.toss.im/2d-emojis/png/4x/u1F4B8.png';

  return (
    <div
      className="flex min-h-screen flex-col items-center justify-center p-6"
      style={{ backgroundColor: colors.background }}
    >
      <div className="mb-8 w-full">
        <Post.Paragraph typography="t7" color={colors.grey600} style={{ textAlign: 'center' }}>
          나의 소비 성향은?
        </Post.Paragraph>
        <TdsResult
          figure={
            <Asset.Image
              src={resultIconSrc}
              frameShape={Asset.frameShape.CleanH60}
            />
          }
          title={data.title}
          description={
            <Post.Paragraph typography="t5" color={colors.grey700} style={{ whiteSpace: 'pre-wrap' }}>
              {data.description}
            </Post.Paragraph>
          }
        />
      </div>
      <div className="mb-10 flex w-full flex-col gap-2">
        <div className="bubble-row bubble-row-left">
          <Bubble
            background="grey"
            withTail
            className="bubble-inline"
            style={{ alignSelf: 'flex-start', width: 'fit-content', maxWidth: '80%' }}
          >
            지금까지 답변을 기반으로 성향을 분석했어요.
          </Bubble>
        </div>
        <div className="bubble-row bubble-row-right">
          <Bubble
            background="blue"
            withTail
            className="bubble-inline bubble-right-inline"
            style={{ alignSelf: 'flex-end', width: 'fit-content', maxWidth: '80%' }}
          >
            나랑 잘 맞는 소비 팁도 알려줘!
          </Bubble>
        </div>
      </div>
      <div className="mb-10 w-full">
        <BoardRow
          title="결과는 어떻게 계산되나요?"
          prefix={<BoardRow.Prefix>Q</BoardRow.Prefix>}
          icon={<BoardRow.ArrowIcon />}
        >
          <BoardRow.Text>
            각 질문의 선택지를 E 또는 I로 집계해 더 높은 점수의 타입을 결과로 보여줘요.
          </BoardRow.Text>
        </BoardRow>
        <Border variant="full" />
        <BoardRow
          title="테스트는 다시 할 수 있나요?"
          prefix={<BoardRow.Prefix>Q</BoardRow.Prefix>}
          icon={<BoardRow.ArrowIcon />}
        >
          <BoardRow.Text>
            언제든 다시 시작할 수 있어요. 성향 변화도 함께 확인해봐요.
          </BoardRow.Text>
        </BoardRow>
        <Border variant="full" />
        <BoardRow
          title="내 데이터는 저장되나요?"
          prefix={<BoardRow.Prefix>Q</BoardRow.Prefix>}
          icon={<BoardRow.ArrowIcon />}
        >
          <BoardRow.Text>
            이 테스트는 저장 없이 결과만 보여주는 간단한 페이지예요.
          </BoardRow.Text>
        </BoardRow>
      </div>
      <div className="w-full">
        <Button
          onClick={() => navigate('/')}
          display="full"
          size="xlarge"
          color="primary"
          variant="fill"
        >
          다시 테스트하기
        </Button>
        <div className="mt-3">
          <Button
            onClick={() => setBottomSheetOpen(true)}
            display="full"
            size="large"
            color="dark"
            variant="weak"
          >
            결과 해석 더보기
          </Button>
        </div>
      </div>
      <div className="mt-10 w-full">
        <BottomInfo
          bottomGradient={`linear-gradient(${colors.greyBackground}, rgba(255,255,255,0))`}
        >
          <Post.Ul paddingBottom={24} typography="t7">
            <Post.Li>이 테스트는 간단한 재미용 결과를 제공해요.</Post.Li>
            <Post.Li>결과는 저장되지 않고 화면에만 표시돼요.</Post.Li>
            <Post.Li>개인의 상황에 따라 소비 판단은 달라질 수 있어요.</Post.Li>
          </Post.Ul>
        </BottomInfo>
      </div>
      <BottomSheet
        UNSAFE_disableFocusLock
        open={isBottomSheetOpen}
        onClose={() => setBottomSheetOpen(false)}
        header={<BottomSheet.Header>결과 해석 가이드</BottomSheet.Header>}
        headerDescription={
          <BottomSheet.HeaderDescription>
            내 소비 성향을 이해하는 기준이에요.
          </BottomSheet.HeaderDescription>
        }
        cta={
          <div className="px-6 pb-6">
            <Button
              onClick={() => setBottomSheetOpen(false)}
              display="full"
              size="large"
              color="primary"
              variant="fill"
            >
              닫기
            </Button>
          </div>
        }
      >
        <Post.Paragraph typography="t6">
          E는 즉흥적인 소비와 경험을 중시하는 타입, I는 계획적인 저축과 안정감을 중시하는
          타입으로 분류돼요.
        </Post.Paragraph>
        <Post.Ul paddingBottom={24} typography="t6">
          <Post.Li>선택 횟수가 많은 쪽이 결과로 표시돼요.</Post.Li>
          <Post.Li>점수가 비슷하면 E 타입으로 안내돼요.</Post.Li>
          <Post.Li>성향은 상황에 따라 달라질 수 있어요.</Post.Li>
        </Post.Ul>
      </BottomSheet>
    </div>
  );
}
