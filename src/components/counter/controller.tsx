import { Button } from '@/components/ui/button';
import { useDecreaseCount, useIncreaseCount } from '@/store/count';

const Controller = () => {
  //count에서 actions만 가져오기
  const increase = useIncreaseCount();
  const decrease = useDecreaseCount();

  return (
    <div>
      <Button onClick={decrease}>-</Button>
      <Button onClick={increase}>+</Button>
    </div>
  );
};

export default Controller;
