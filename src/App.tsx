import React, { useState, useMemo } from 'react'
import './App.css'
import DateFilter from '../src/DateFilter'

function App() {
  const filings = [
    { id: 1, type: '10-K', date: '2024-12-31' },
    { id: 2, type: '10-Q', date: '2025-11-30' },
    { id: 3, type: '10-Q', date: '2023-08-31' },
    { id: 4, type: '8-K', date: '2025-12-31' },
  ]

  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [selectedTypes, setSelectedTypes] = useState<string[]>(['10-Q', '8-K'])
  const [startDate, setStartDate] = useState<string>('')
  const [endDate, setEndDate] = useState<string>('')

  const toggleType = (type: string) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    )
  }

  // Filter filings in real time
  const filteredFilings = useMemo(() => {
    return filings.filter((f) => {
      const matchesType =
        selectedTypes.length === 0 || selectedTypes.includes(f.type)

      const filingDate = new Date(f.date)
      const matchesStart =
        !startDate || filingDate >= new Date(startDate + 'T00:00:00')
      const matchesEnd =
        !endDate || filingDate <= new Date(endDate + 'T23:59:59')

      return matchesType && matchesStart && matchesEnd
    })
  }, [filings, selectedTypes, startDate, endDate])

  return (
    <div className='app'>
      <h2>Filings</h2>
      <div className='filings-list'>
        {filteredFilings.length > 0 ? (
          filteredFilings.map((f) => (
            <div key={f.id} className='filing-item'>
              <span className='filing-type'>{f.type}</span>
              <span className='filing-date'>{f.date}</span>
            </div>
          ))
        ) : (
          <div className='empty-state'>No filings match your filters</div>
        )}
      </div>

      <button className='filter-btn' onClick={() => setIsFilterOpen(true)}>
        Filter
      </button>

      {isFilterOpen && (
        <div className='modal'>
          <div className='modal-content'>
            <h3>Filter Model</h3>

            {/* Filing Types */}
            <div className='filter-section'>
              <h4>Filing Types</h4>
              <div className='chip-container'>
                {['10-K', '10-Q', '8-K'].map((type) => (
                  <button
                    key={type}
                    className={`chip ${
                      selectedTypes.includes(type) ? 'chip-selected' : ''
                    }`}
                    onClick={() => toggleType(type)}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Date Range */}
           <DateFilter/>
            {/* Actions */}
            <div className='modal-actions'>
              <button
                className='apply-btn'
                onClick={() => setIsFilterOpen(false)}
              >
                Apply
              </button>
              <button
                className='cancel-btn'
                onClick={() => setIsFilterOpen(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App

// import { useState ,useRef, useMemo, useEffect } from 'react'
// import './App.css'

// function App() {

// const   filingData=[
//     {Filing_ID: "1", FILING_TYPE:"10_k", FILING_DATE:"2024-12-31"},
//     {Filing_ID: "2", FILING_TYPE:"10_Q", FILING_DATE:"2025-11-31"},
//     {Filing_ID: "3", FILING_TYPE:"10_Q", FILING_DATE:"2023-8-31"},
//     {Filing_ID: "4", FILING_TYPE:"18_k", FILING_DATE:"2025-12-31"}
//   ]

//   let startDate:null;
//   let endDate:null;
//    let filingTypes:string[]=[]

//   type FilingFilterState={
//     startDate:null,
//     endDate: null,
//     filingTypes: string[]
//   }
// // state for filter model visibility
// const [isFilteringModelOpen,setIsFilteringModelOpen] =useState<boolean>(false);

// // state for loading indicator
// const [isRefetchingFilings,setIsRefetchingsFilings] = useState<boolean>(false)

// // state for current filter values

// const [currentFilter, setCurrentFilter] = useState<FilingFilterState>({
//   startDate: null,
//   endDate: null,
//   filingTypes: [],
// })
//Ref to store All filing types ever seen (persists across filters)

// const masterFilingTypesRef = useRef<string[]>([]);

// step 2:initail data load
// when the component loads ,it receives filingData from the store (fetched elsewhere when a company is selected)

// Transform raw filing data

// const transformedFilings=useMemo(()=>
// transformAllFilingsData(filingData || []),[filingData]
// )

// step 3 : Extract unique Filing types

// const currentFilingTypes =useMemo(()=>{

//   const types = transformedFilings
//   .map((filing)=>filing.FILING_TYPE)
//   .filter((type):type is string => !!type);
// return Array.from(new Set(types));
// },[ transformedFilings]);

//step4: Build Master List & initialize filter
// useEffect(()=>{

//   // if(currentFilingTypes.length > 0){

//   //   // Merge with existing master list

//   //   const alltypes = new Set([
//   //     ...masterFilingTypesRef.current, ...currentFilingTypes
//   //   ]);

//   //   masterFilingTypesRef.current = Array.from(allTypes);

//     // initialize filter with all types on first load

// // setCurrentFilter((prev)=>{
// //   if(prev.filingTypes.length===0{  // First load only

// //     return {
// //       ...prev,
// //       filingTypes:Array.from(allTypes) // All types selected by default
// //     };
// //   }
// //   return prev;
// //   )
// // }
// // ,[currentFilingTypes])

// //   }

// // })

// // result after first load:

// //  currentFilter={
// //   startDate:null,
// //   endDate:null,
// //   filingTypes:["10k", "10-Q", "8-k"]
// // }

// // masterFilingTypesRef.current=["10-k", "10-Q","8-k"]

// // Phase2: User interface Display

// {/* <div  className=''>
// <CheckBox checked ={isPublicFilingsChecked}></CheckBox>
// <div> Invester Relations Docs</div>

// </div>

// <button
// onClick={handleOpenFilter}
// disabled={isRefetchingFilings}
// >
// {isRefetchingFilings ? "loading..." :"Filter"}

// </button> */}

// // {transformedFilings.length> 0?(
// //   <div>

// //     {transformedFilings.map((filing)=> renderFilingItem(filing))}
// //   </div>
// // ):
// // (<div> No filings sjhudhuheid</div>)}

// // phase 3 : user opens Filter Model

// // step :6 user clicks "  Filter " button

// // const handleOpenFilter =()=>{
// //   setIsFilteringModelOpen(true);

// // }

// // step7: Filter Model Renders
// // const renderFilterModel=()=>{

//   // <Popup showPopup={isFilteringModelOpen}>
//     {/* Date Range selection */}
// //  <div>
//   //  <div> Date Range</div>

//    {/* start Date Picker */}

//    {/* <DatePicker
//    value={currentFilter.StartDate}
//     onChange={(event)=> handleStartdatechange(event.value)}
//     min={currentFilter.startDate?? undefined}
//    /> */}

//   {/* end date picker */}
//   {/* <DatePicker
//    value={currentFilter.endDate}
//     onChange={(event)=> handleEnddatechange(event.value)}
//     min={currentFilter.startDate?? undefined}
//    /> */}

// {/* Filings Type Section */}

// {/* <div>
// <diV>Filing Type</diV> */}

// {/* render all types from master list */}
// {/* {masterFilingTypesRef.current.map((type)=>{
//   <label key ={type}>
//     <checkBox
//     checked ={currentFilter.filingTypes.includes(type)}
//     onChange={(e)=> handleFingtypeToggle(type,e.target.checked)}
//     />
//  <span> type</span>
//   </label>
// })}
// </div> */}

//  {/* </div>

//   </Popup>
// } */}

// {/* </div> */}

// {/* phase 4 :user Modifies Filter */}

// // const handleStartdatechange=(value:Date| null)=>{
// //  setCurrentFilter(prev)=>{
// //   // Auto clear end date if its now before start date

// //   const nextEndDate=
// //   prev.endDate && value && preview.endDate<value?null : prev.enddate;
// //  }
// // return {
// //   ...prev,
// //   startdate: value,
// //   endDate:nextEndDate

// // }
// // }

// // step 8B : user changes End date

// // const handleEnddate= (value:date|null)=>{
// //   setCurrentFilter((prev)=>({
// //   ...prev,
// //   endDate:value
// //   }))
// // }

// // 8c: User Toggles Filing type

// // const handleFilingTypeToggle=(type:string,checked:boolean)=>{
// //   setCurrentFilter((prev)=>{
// //     const current = new Set(prev.filingTypes)  // convert to set for easy add/ remove

// //     if(checked){
// //       current.add(type);

// //     }
// //     else{
// //       current.delete(type);

// //     }
// //     return {
// //       ...prev,
// //       filingtypes:Array.from(current)
// //     }
// //   })
// // }

// // phase 5: user applies filter

// // step 9 :user clicks "Apply"

// // step 10::API call with filters

// // const refetchFilingswithFilters = async (filter:FilingsFilterState)=>{

// //   if(!selectedCompany? acuity_security_id){
// //     return;
// //   }// show loading state

// //   try{
// //     const arrAcuitySecurityid= [selectedCompany.acuity_security-id];

// //     // step 10A : Format dates for API
// //   const customDateRange = filter.startDate && filter.endDate?{
// // start : filter.startDate.toISOString().split("T")[0],
// // end:  filter.endDate.toISOString().split("T")[0],

// //   }:undefined
// //   }

// //   //step 10B : Format filing types for API

// //   const selectedFilingTypes= filter.filingTypes.length> 0? filter.filingTypes: undefined

// //   // Step 10C: Create API payload
// //   const filingPayload= createFilingPayload(
// //     arrAcuitySecurityid,
// //     customDateRange,
// //     selectedFilingTypes
// //   );

// //   // step 10D: make API call

// //   const filingPayloaddata= await filingsAPi.mutateAsync(filingpayload);

// //   // Step 10E: update store with filtered results

// //   setFilingsData( filingpayloadData?.data?.results||[]);

// // }

// // catch(error){
// //   console .error( "failed to fetch filings with applied filters ")
// // }

// // phase 14: User clicks Undo
// // const resetFilter:FilingFilterState={
// //   startDate:null;
// //   endDate:null;
// //   filingTypes:[] // Empty =all types fromserver
// // };

// // setCurrentFilter(resetFilter);

// // setSelectedFilings([])

// // //closeModel
// // setIsFilteringModelOpen(false);

//   return (
//     <>

//     </>
//   )
//  }
