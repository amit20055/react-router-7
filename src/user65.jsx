import {Link} from"react-router"
function User65() {
    const usersData=[
        {id:1,name:'Amit'},
        {id:2,name:'Amartya'},
        {id:3,name:'Ambuj'},
        {id:4,name:'Anna'},
        {id:5,name:'Shrijay'},
        {id:6,name:'Shubham'}
    ]

  return (
    <div style={{marginLeft:20}}>
      <h1>Users List</h1>
      {
        usersData.map((item)=>(
            <div >
                <h4> <Link to={"/users/"+item.id}>{item.name}</Link></h4>
            </div>
        ))
      }
      <h1>Users List with name in URL</h1>
      {
        usersData.map((item)=>(
            <div >
                <h4> <Link to={"/users/"+item.id+"/"+item.name}>{item.name}</Link></h4>
            </div>
        ))
      }
    </div>
  )
}

export default User65;