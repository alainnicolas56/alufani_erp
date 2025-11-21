import Loader from '../../public/icons/loader.png';
import Image from 'next/image';

const Loading = () => {
  return (
    <div className="w-full h-screen flex items-center justify-center bg-background">
      <Image 
        src={Loader} 
        alt="Loading..."
        width={64}
        height={64}
        className="animate-spin duration-500" />
    </div>
  );
};

export default Loading;
