import { Greeting, Message, Button } from './Components'
import './App.css'

function onClickFunc() {
  console.log('Hello, World!')
}

function App() {
  return (
    <>
    <Greeting name='Максим'></Greeting>
    <Message text='Hello, World!'></Message>
    <Button onClick={onClickFunc}></Button>
    </>
  )
}

export default App
