import './App.css'
import { useDispatch , useSelector } from 'react-redux'
import { update , getClicksValue } from './redux/clicksSlice';


function App() {
  const dispatch = useDispatch();
  const quantityOfClicks = useSelector(getClicksValue);
console.log(quantityOfClicks)

  return (
    <>
      <h2>Clicks: {quantityOfClicks}</h2>
      <button type="button" onClick={() => dispatch(update(1))}>+1</button>
    </>
  )
}

export default App
