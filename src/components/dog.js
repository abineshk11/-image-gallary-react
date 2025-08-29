


export default function Dog(props) {
  return (
    <>
      <div className="gallary-container">
        <div className="dog-images">

          <img src={props.img} alt=""></img>
          <h1>{props.name}</h1>
        </div>
      </div>
    </>
  )
}
