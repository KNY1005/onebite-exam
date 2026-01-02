import { useCount } from '@/store/count';

const Viwer = () => {
  const count = useCount();

  return <div>{count}</div>;
};

export default Viwer;
