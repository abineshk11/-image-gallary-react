import images from "./image"

import Dog from "./dog"

function Gallary() {
    return (
        <div className="container">
            {
                images.map(function (item) {
                    return (<Dog img={item.img} name={item.name}></Dog>)
                })
            }
        </div>)
}

export default Gallary