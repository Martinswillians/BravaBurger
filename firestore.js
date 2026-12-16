rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {

    function isSignedIn() {
      return request.auth != null;
    }

    function email() {
      return request.auth.token.email;
    }

    // Somente o desenvolvedor / release manager pode promover versões e gerenciar snapshots/catálogo
    function isDevReleaseManager() {
      return isSignedIn() && (
        email() == 'willbrasilia@gmail.com' ||
        email() == 'willbrasilias@gmail.com'
      );
    }

    // Usuários autorizados da mentoria, QA/requisitos e clientes de homologação/produção
    function isAllowedUser() {
      return isDevReleaseManager() || (
        isSignedIn() && (
          email() == 'dudamartinsdf@gmail.com' ||
          email() == 'dudammaritns@gmail.com' ||
          email() == 'cliente.hml@bravaburger.com.br' ||
          email() == 'cliente.prd@bravaburger.com.br'
        )
      );
    }

    // Snapshots por ambiente: environments/dev, environments/hml, environments/prd
    match /environments/{envId} {
      allow read: if isAllowedUser();
      allow write: if isDevReleaseManager() && envId in ['dev', 'hml', 'prd'];
    }

    // Pedidos isolados por ambiente: orders_dev, orders_hml, orders_prd
    match /{colName}/{docId} {
      allow read: if colName in ['orders_dev', 'orders_hml', 'orders_prd'] && isAllowedUser();
      allow create: if colName in ['orders_dev', 'orders_hml', 'orders_prd'] && isAllowedUser();
      allow update, delete: if colName in ['orders_dev', 'orders_hml', 'orders_prd'] && isDevReleaseManager();
    }

    // Registro de testes e aceite
    match /qa_results/{docId} {
      allow read: if isAllowedUser();
      allow create, update: if isAllowedUser();
      allow delete: if isDevReleaseManager();
    }

    match /{document=**} {
      allow read, write: if false;
    }
  }
}