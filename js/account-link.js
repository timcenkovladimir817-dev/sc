'use strict';
// Ссылки на вход/админку в шапке книги — зависят от роли.
// Шапка (#account-links) перерисовывается после проверки доступа.
(function () {
  async function render() {
    if (window.__appReady) { try { await window.__appReady; } catch (e) { /* доступ уже закрыт */ } }
    const role = window.USER_ROLE;
    if (!role) return; // перенаправление на вход или доступ закрыт
    const demo = !!window.DEMO_MODE;
    const host = document.querySelector('.header__actions');
    if (!host || document.querySelector('#account-links')) return;
    const staff = role === 'admin' || role === 'teacher';
    host.innerHTML = `
      <div id="account-links" class="account-links">
        ${demo ? '<span class="header__demo" title="Вход временно отключён для проверки дизайна">Демо-режим</span>' : ''}
        ${staff ? '<a class="header__login" href="admin/">Панель обучения</a>' : ''}
        ${demo ? '' : '<button type="button" class="header__logout" id="account-logout">Выйти</button>'}
      </div>`;
    if (demo) return;
    host.querySelector('#account-logout').addEventListener('click', async (e) => {
      e.preventDefault();
      if (window.sb) { try { await sb.auth.signOut(); } catch (err) { /* всё равно уходим */ } }
      location.replace('login.html');
    });
  }
  render();
  if (!document.querySelector('#account-links')) document.addEventListener('DOMContentLoaded', render);
})();
