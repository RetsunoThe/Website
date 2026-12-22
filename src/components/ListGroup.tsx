function ListGroup()
{

    const items = [
        'Portuguese',
        'English',
        'French',
        'Japanese'
    ]


    const getMessage = () => {

        return (items.length === 4) ? <p>No Item Found</p> : null;
    }

    return <>
        <h1>Renee</h1>
        <h1>{getMessage()}</h1>
        
        <ul className="list-group">
            {items.map(  (item)   =>   (<li key ={item} className="list-group-item">{item}</li>)  )}
        </ul>  

    </>
    
}


export default ListGroup;