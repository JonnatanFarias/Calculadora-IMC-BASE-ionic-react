import { IonButton, IonCard, IonCardContent, IonIcon, IonInput, IonText } from '@ionic/react';
import './ExploreContainer.css';
import { calculatorOutline, checkmark } from 'ionicons/icons';
import { useState } from 'react';

interface ContainerProps { }

const ExploreContainer: React.FC<ContainerProps> = () => {
  const [peso, setPeso] = useState('');
  const [altura, setAltura] = useState('');
  const [resultado, setResultado] = useState<number | null>(null);
  const [categoria, setCategoria] = useState('--');
  const [corCategoria, setCorCategoria] = useState('#ffffff');

  const calcularIMC = () => {
    const p = parseFloat(peso);
    const a = parseFloat(altura);
    if (!p || !a) {
      setResultado(null);
      setCategoria('Preencha os campos corretamente 😅');
      setCorCategoria('#cccccc');
      return;
    }

    const imc = p / (a * a);
    setResultado(imc);

    if (imc < 18.5) {
      setCategoria('Baixo peso 😅 — Vai comer um pastel, tá sumindo!');
      setCorCategoria('#00bcd4');
    } else if (imc < 25) {
      setCategoria('Normal 😎 — Tá no ponto, parabéns!');
      setCorCategoria('#4caf50');
    } else if (imc < 30) {
      setCategoria('Sobrepeso 😬 — Tá quase, só diminuir o refri já ajuda!');
      setCorCategoria('#ffc107');
    } else if (imc < 35) {
      setCategoria('Obesidade grau I 🍕 — Hora de repensar aquele segundo prato...');
      setCorCategoria('#ff9800');
    } else if (imc < 40) {
      setCategoria('Obesidade grau II 🍔 — Melhor deixar o delivery no vácuo hoje!');
      setCorCategoria('#f44336');
    } else {
      setCategoria('Obesidade grau III 💀 — Meu filho… já era kkk');
      setCorCategoria('#b71c1c');
    }
  };

  return (
    <IonCard style={{ height: '550px', margin: '20px', borderRadius: '20px', boxShadow: '0 4px 15px rgba(0,0,0,0.2)' }}>
      <IonCardContent>
        <IonText color="primary">
          <h1 style={{ textAlign: 'center', fontWeight: '700', marginBottom: '20px' }}>Preencha os dados abaixo 💪</h1>
        </IonText>

        <div style={{ padding: '10px 0' }}>
          <label>Peso (kg)</label>
          <IonInput
            onIonInput={(e) => setPeso(e.detail.value!)}
            fill="outline"
            type="number"
            placeholder="Ex: 70"
          ></IonInput>
        </div>

        <div style={{ padding: '10px 0' }}>
          <label>Altura (m)</label>
          <IonInput
            onIonInput={(e) => setAltura(e.detail.value!)}
            fill="outline"
            type="number"
            placeholder="Ex: 1.75"
          ></IonInput>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
          <IonButton expand="block" onClick={calcularIMC}>
            <IonIcon slot="start" icon={calculatorOutline}></IonIcon>
            Calcular
          </IonButton>
        </div>

        {resultado !== null && (
          <div
            style={{
              textAlign: 'center',
              marginTop: '30px',
              padding: '20px',
              borderRadius: '15px',
              backgroundColor: '#121212',
            }}
          >
            <h2 style={{ color: '#fff', fontSize: '60px', margin: '0' }}>{resultado.toFixed(2)}</h2>
            <p style={{ color: corCategoria, fontWeight: 'bold', marginTop: '15px', fontSize: '18px' }}>
              {categoria}
            </p>
          </div>
        )}
      </IonCardContent>
    </IonCard>
  );
};

export default ExploreContainer;
