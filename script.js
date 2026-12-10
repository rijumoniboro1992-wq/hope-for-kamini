const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle?.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
mainNav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();
const campaignUrl = 'https://m-lp.co/kaminibo-2';
const toast = document.getElementById('toast');
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2600);
}
document.querySelectorAll('[data-share]').forEach(button => {
  button.addEventListener('click', async () => {
    const shareData = {
      title: 'Hope for Kamini – Every Contribution Matters',
      text: 'Please support Kamini Boro’s cancer treatment journey. Every contribution and every share matters.',
      url: campaignUrl
    };
    if (navigator.share) {
      try { await navigator.share(shareData); } catch (e) { /* Share cancelled by visitor. */ }
    } else if (navigator.clipboard) {
      try { await navigator.clipboard.writeText(shareData.text + ' ' + campaignUrl); showToast('Campaign message copied.'); }
      catch (e) { showToast('Please copy the Milaap link: ' + campaignUrl); }
    } else {
      showToast('Please share this link: ' + campaignUrl);
    }
  });
});
