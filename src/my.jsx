function Greeting() {
  return (
    <div className="greeting">
      <h1>STUDENT DETAILS</h1>
      <p>NAME:BATHMESH.S</p>
      <p>ROLL:26MCA008</p>
      <p>BATCH:2026-2028</p>
      <button onclick={detail}>VIEW DETAILS</button>
    </div>
  );
}


function detail()
{
  return (
                <div className="view-details">
                                document.getElementById("view-details")
                </div>
  )
}


export default Greeting;
