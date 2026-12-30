    const places = [
      { id: 'kersafe', name: 'Kerşafê', current: 'Budaklı · Kerşaf · Kafar Shama', lat: 37.378447, lng: 41.350157, notes: { ar: 'أكراد مسلمون ومَحلّمية (عرب مسلمون).', en: 'Muslim Kurds and Mḥallami (Muslim Arabs).', tr: 'Müslüman Kürtler ve Mhallamiler (Müslüman Araplar).' } },
      { id: 'dalin', name: 'Dalin', current: 'Sivrice · Dalîn', lat: 37.27675, lng: 41.33569, notes: { ar: 'أكراد مسلمون.', en: 'Muslim Kurds.', tr: 'Müslüman Kürtler.' } },
      { id: 'enhıl', name: 'Enhıl / Nehile', current: 'Yemişli · Nehile · Anḥil', lat: 37.32806, lng: 41.34167, notes: { ar: 'سريان مسيحيون وأكراد من شيمكان.', en: 'Christian Syriacs and Şemikan Kurds.', tr: 'Hristiyan Süryaniler ve Şemikan Kürtleri.' } },
      { id: 'bacine', name: 'Bacine / Becenne', current: 'Güven · Bacin · Bajenne', lat: 37.359, lng: 41.390, notes: { ar: 'أكراد إيزيديون من شيمكان.', en: 'Êzidi (Yazidi) Kurds of Şemikan.', tr: 'Şemikan Êzidi Kürtleri.' } },
      { id: 'barbunis', name: 'Barbunıs', current: 'Pelitli · Barbunis', lat: 37.33213, lng: 41.40036, notes: { ar: 'عرب مسلمون.', en: 'Muslim Arabs.', tr: 'Müslüman Araplar.' } }
    ];

    const mapEl = document.getElementById('map');
    let map = null;
    let activeLanguage = 'ar';
    const markers = new Map();

    if (window.maplibregl && mapEl) {
      map = new maplibregl.Map({
        container: 'map',
        style: 'https://tiles.openfreemap.org/styles/liberty',
        center: [41.36, 37.34],
        zoom: 10.5,
        attributionControl: true,
        cooperativeGestures: true
      });

      map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-left');

      const bounds = new maplibregl.LngLatBounds();
      places.forEach((place, index) => {
        const markerElement = document.createElement('button');
        markerElement.className = 'map-marker';
        markerElement.type = 'button';
        markerElement.setAttribute('aria-label', `عرض ${place.name} على الخريطة`);
        markerElement.textContent = String(index + 1);

        const popup = new maplibregl.Popup({ offset: 19, closeButton: true, closeOnClick: false })
          .setHTML(`<strong>${place.name}</strong><br><span>${place.current}</span><br><small>${place.notes[activeLanguage] || place.notes.ar}</small>`);

        const marker = new maplibregl.Marker({ element: markerElement, anchor: 'bottom' })
          .setLngLat([place.lng, place.lat])
          .setPopup(popup)
          .addTo(map);

        markers.set(place.id, marker);
        bounds.extend([place.lng, place.lat]);
      });

      map.on('load', () => {
        map.fitBounds(bounds, { padding: { top: 45, right: 45, bottom: 45, left: 45 }, maxZoom: 12.5, duration: 0 });
      });
      map.on('error', (event) => {
        if (event && event.error) console.warn('Map loading issue:', event.error.message);
      });
      window.addEventListener('load', () => setTimeout(() => map && map.resize(), 250));
      window.addEventListener('resize', () => map && map.resize());
    } else if (mapEl) {
      mapEl.innerHTML = '<div style="padding:28px;color:#465148;font-size:15px;line-height:2">الخريطة ما تحمّلت. افتح روابط خرائط Google الموجودة داخل بطاقات القرى.</div>';
    }

    document.querySelectorAll('.place-button').forEach(button => {
      button.addEventListener('click', () => {
        const place = places.find(item => item.id === button.dataset.place);
        const marker = place ? markers.get(place.id) : null;
        if (!place || !map || !marker) return;
        map.flyTo({ center: [place.lng, place.lat], zoom: 14, speed: 1.15 });
        marker.togglePopup();
      });
    });

    
