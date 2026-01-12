import React, { useState } from 'react'
import './DateFilter.css'

function DateFilter() {
  const [fromDate, setFromDate] = useState<string>('')
  const [toDate, setToDate] = useState<string>('')

  const handleRefineSearch = () => {
    console.log('Refine search with:', { fromDate, toDate })
    // Here you would trigger your API call or filtering logic
  }

  return (
    <div className='date-filter'>
      <h3>Publishing Date (MM/DD/YYYY)</h3>

      <div className='date-inputs'>
        <label>
          From
          <div className='date-field'>
            <input
              type='date'
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
            />
            <span className='calendar-icon'>📅</span>
          </div>
        </label>

        <label>
          To
          <div className='date-field'>
            <input
              type='date'
              value={toDate}
              min={fromDate} // ensures "to" is not before "from"
              onChange={(e) => setToDate(e.target.value)}
            />
            <span className='calendar-icon'>📅</span>
          </div>
        </label>
      </div>

      <button className='refine-btn' onClick={handleRefineSearch}>
        Refine Search
      </button>
    </div>
  )
}

export default DateFilter
