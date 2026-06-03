import { useEffect } from "react";

const usePageTitle = (title) => {
  // 페이지 타이틀명 변경
  useEffect(() => {
    const $title = document.getElementsByTagName("title")[0];
    $title.innerText = title;
  }, [title]);
};

export default usePageTitle;
