const Card = (props) => {
    console.log(props);
    
  return (
<>
    <div className="card">
        <img src="https://mir-s3-cdn-cf.behance.net/projects/404/29279e85235477.Y3JvcCwxMjQxLDk3MCwwLDM5Mw.png" alt="" />
        <h1>{props.user},{props.age}</h1>
        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Esse, repudiandae.</p>
        <button>View Profile</button>

      </div>
</>
  )
}

export default Card