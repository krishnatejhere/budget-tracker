import { useContext, useState } from 'react'
import './App.css'
import { ExpenseContext } from './assets/Components/ExpenseContext'
import UploadPage from './assets/Pages/UploadPage'
import HomePage from './assets/Pages/HomePage'


function App() {
  const [count, setCount] = useState(0)
  const {expenseData} = useContext(ExpenseContext)
  const detailedExpenses = expenseData?.detailedExpenses
  return (
    <>
    {detailedExpenses.length > 1? 
      <HomePage />:
      <UploadPage />
      }
    </>
  )
}

export default App
