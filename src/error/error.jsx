

export default function ErrorMsg({error}) {
   
    
  return (
 <div className="p-4 mb-4 mt-2 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400" role="alert">
  <span className="font-medium" >{error}</span> 
</div>
  )
}
