import { useParams, useNavigate } from "react-router-dom";
import Header from "../component/Header";
import Button from "../component/Button";
import Viewer from "../component/Viewer";
import useDiary from "../hooks/useDiary";
import { getStringedDate } from "../util/get-stringed-date";
import usePageTitle from "../hooks/usePageTitle";

const Diary = () => {
  const params = useParams();
  const nav = useNavigate();
  usePageTitle(`${params.id}번째 일기`);

  const curDiaryItem = useDiary(params.id);

  if (!curDiaryItem) {
    return <div>데이터 로딩중...</div>;
  }

  const { createdDate, emotionId, content } = curDiaryItem;
  const title = getStringedDate(new Date(createdDate));

  return (
    <div>
      <Header
        title={`${title} 일기`}
        leftChild={
          <Button onClick={() => nav(-1)} text={"< 뒤로 가기"}></Button>
        }
        rightChild={
          <Button
            onClick={() => nav(`/edit/${params.id}`)}
            text={"수정하기"}
          ></Button>
        }
      ></Header>
      <Viewer emotionId={emotionId} content={content}></Viewer>
    </div>
  );
};

export default Diary;
