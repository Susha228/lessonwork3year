import { useState } from 'react'
import Card from './Components/Card'
import Button from './Components/Button'
import Header from './Components/Header'
import './App.css'
import ColorContext from './Context'

function App() {
  const [color, setColor] = useState('white')

  return (
    <ColorContext.Provider value={{ color, setColor }}>
      <div className="container">
        <div className="main-block">
          <div className="block1">
            <Header
              component={[
                <Button color="red" />,
                <Button color="green" />,
                <Button color="orange" />
              ]}
            />
          </div>
          <div className="block2">
            <Card />
            <Card />
            <Card />
          </div>
        </div>
      </div>
    </ColorContext.Provider>
  )
}

export default App
