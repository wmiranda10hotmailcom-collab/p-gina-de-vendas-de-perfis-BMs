(() => {
  const pixelId = '1199449035902150';

  if (!window.fbq) {
    const queue = function () {
      if (queue.callMethod) {
        queue.callMethod.apply(queue, arguments);
      } else {
        queue.queue.push(arguments);
      }
    };

    window.fbq = queue;
    window._fbq = queue;
    queue.push = queue;
    queue.loaded = true;
    queue.version = '2.0';
    queue.queue = [];

    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.append(script);
  }

  const pixel = window.fbq;
  pixel('init', pixelId);
  pixel('trackSingle', pixelId, 'PageView');

  const offer = document.querySelector('.offer-featured');
  if (offer && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      pixel('trackSingle', pixelId, 'ViewContent', {
        content_name: 'Kit Essencial',
        content_type: 'product',
        content_ids: ['kit-essencial'],
      });
    });
    observer.observe(offer);
  }

  const adId = new URLSearchParams(window.location.search).get('ad_id');
  const hasAdId = /^[0-9]{1,30}$/.test(adId ?? '');

  document.querySelectorAll('a[data-whatsapp-placement]').forEach((link) => {
    if (hasAdId) {
      const destination = new URL(link.href);
      const message = destination.searchParams.get('text');
      destination.searchParams.set('text', `${message}\nReferência do anúncio: ${adId}`);
      link.href = destination.href;
    }

    const trackPurchase = () => pixel('trackSingle', pixelId, 'Purchase', {
      value: 69.90,
      currency: 'BRL',
      content_name: 'Kit Essencial',
      content_type: 'product',
      content_ids: ['kit-essencial'],
      contact_channel: 'whatsapp',
      button_placement: link.dataset.whatsappPlacement,
    });
    link.addEventListener('click', trackPurchase);
    link.addEventListener('auxclick', (event) => {
      if (event.button === 1) trackPurchase();
    });
  });
})();
