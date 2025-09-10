import { Oval } from 'react-loader-spinner/dist/loader/Oval';
import './Loading.css'

const Loading = () => {
    return (
        <div className='spinner'>
        <Oval
            height={80}
            width={80}
            color="#222222"
        />
        </div>
    )
}

export default Loading;