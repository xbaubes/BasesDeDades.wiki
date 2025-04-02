window.$docsify = {
  name: 'BasesDeDades wiki',
  repo: 'https://github.com/xbaubes/BasesDeDades/wiki',
  homepage: 'Home.md',
  auto2top: true,
  loadSidebar: '.docsify/_Sidebar-docsify.md',
  subMaxLevel: 2
};

document.addEventListener('DOMContentLoaded', function () {
  fetch('_Footer.md')
    .then(response => response.text())
    .then(text => {
      document.getElementById('footer').innerHTML = marked.parse(text);
    })
    .catch(error => console.error('Error carregant _Footer.md:', error));
});
