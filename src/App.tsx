import ListGroup from './components/ListGroup';

function App()
{
  let items = [
        'Portuguese',
        'English',
        'French',
        'Japanese',
    ]


    const handleSelectItem = (item: string) => {
      console.log(item);
    }

  return (
  <div><ListGroup items={items} heading={"string"} onSelectItem={handleSelectItem}/></div>
  );
}





export default App;