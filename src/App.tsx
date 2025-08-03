import { Redirect, Route } from 'react-router-dom';
import { IonApp, IonRouterOutlet } from '@ionic/react';
import { IonReactRouter } from '@ionic/react-router';
// If the file exists as ExploreContainer.tsx or .jsx, keep this line.
// If the file is named differently (e.g., ExploreContainerPage.tsx), update the import accordingly:
// import ExploreContainer from './pages/ExploreContainerPage';
import ExploreContainer from './components/ExploreContainer';
import Mapa from './components/Mapa';

/*Tommy B Diaz Jose 2020-9949*/ 
import '@ionic/react/css/core.css';

const App: React.FC = () => (
  <IonApp>
    <IonReactRouter>
      <IonRouterOutlet>
        <Route exact path="/home" component={ExploreContainer} />
        <Route exact path="/mapa" component={Mapa} />
        <Redirect exact from="/" to="/home" />
      </IonRouterOutlet>
    </IonReactRouter>
  </IonApp>
);

export default App;
