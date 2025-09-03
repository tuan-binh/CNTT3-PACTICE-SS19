import { useEffect, useState } from 'react';

function Ex05() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let id = setInterval(() => {
      setCount((preInterval) => preInterval + 1);
    }, 1000);

    return () => {
      clearInterval(id);
    };
  }, []);
  return (
    <div>
      <h3>Exercise 05</h3>
      <Ex05 />
      <h1>Bo dem: {count}</h1>
      <hr />
    </div>
  );
}

export default Ex05;
