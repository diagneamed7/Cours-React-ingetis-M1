import Owl from '../src/owl';

function App() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
      <h1>Ma Collection de Hiboux</h1>
      
      {/* Test avec une image valide */}
      <Owl 
      imageUrl='../src/assets/images.jpeg'
        description="jujutsu kaisen" 
      />

      {/* Test avec une autre image */}
      <Owl 
      imageUrl='../src/assets/Jujutsu_Kaisen.webp'
        description="Jujtsu Kaisen" 
      />

      {/* Test du bonus : Sans image fournie */}
      <Owl description="Hibou Invisible" />
    </div>
  );
}

export default App;