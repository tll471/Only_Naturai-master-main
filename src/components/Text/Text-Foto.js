import data from '../../idk.json';
import './Text.css';

export function Text() {
  return (
    <div className="div-main">
      <h1 className='titulka'>{data.subject.name}</h1>
      {data.chapters.map((chapter) => (

        <div className="chapter">
          <h2 className='H2'>{chapter.name}</h2>
          <p className='text-p'>{chapter.text}</p>

        <div className='Pictures2'>
          {chapter.photos_list.map((photo) => (
            
            <img src={`/img/${photo}`} alt={chapter.name} className='Pictures'/>
            
          ))}
          </div>
        </div>
        
      ))}
    </div>
  );
}


export default Text