// © 2026 LetMeow LLC
document.addEventListener('DOMContentLoaded', () => {
  const root = document.getElementById('root');
  const year = new Date().getFullYear();
  root.innerHTML = `
    <div class="center">
      <h1>SP от kokareview</h1>
      <p>Мои личные проекты</p>
      <button id="socials">Соцсети</button><br />
      <button id="projects">Проекты</button><br />
      <button id="repository">Репозиторий проекта</button><br />
      <p>© 2026 LetMeow LLC</p>
    </div>
  `
});
