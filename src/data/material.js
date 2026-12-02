// Liste de secours utilisée quand le catalogue Google Fonts n'est pas accessible
export const MATERIAL_FALLBACK = `10k 10mp 11mp 12mp 13mp 14mp 15mp 16mp 17mp 18_up_rating 19mp 1k 1k_plus 1x_mobiledata 20mp 21mp 22mp 23mp 24fps_select 24mp 2d 2d_2 2k 2k_plus 2mp 30fps_select 360 3d 3d_rotation 4k 4k_plus 4mp 50mp 5g 60fps abc ac_unit access_alarm access_time accessibility accessibility_new accessible account_balance account_box account_circle account_tree add add_2 add_a_photo add_alert add_box add_business add_call add_chart add_circle add_comment add_home add_link add_location add_photo_alternate add_reaction add_shopping_cart add_task add_to_drive adjust admin_panel_settings ads_click air air_freshener alarm alarm_add alarm_off alarm_on album align_center align_horizontal_center align_horizontal_left align_horizontal_right align_vertical_bottom align_vertical_center align_vertical_top all_inbox all_inclusive analytics anchor android apps archive area_chart arrow_back arrow_circle_down arrow_circle_left arrow_circle_right arrow_circle_up arrow_downward arrow_forward arrow_left arrow_right arrow_upward article aspect_ratio assessment assignment attachment audiotrack auto_awesome auto_fix_normal auto_stories autorenew backup badge bar_chart barcode battery_full battery_alert beach_access bed bookmark bookmark_add bookmark_border bookmarks border_all border_bottom border_clear border_color border_left border_outer border_right border_style border_top border_vertical bolt book book_online build build_circle business cached calendar_add_on calendar_month calendar_today calendar_view_day calendar_view_month call call_end camera camera_alt camera_front camera_rear camera_roll cancel category celebration chat chat_bubble chat_bubble_outline check check_box check_box_outline_blank check_circle check_circle_outline checklist chevron_left chevron_right circle clear close cloud cloud_done cloud_off cloud_upload code collections color_lens colors comment compare computer content_copy content_cut content_paste contrast dashboard dashboard_customize dark_mode database delete delete_outline desktop_windows done done_all download drag_handle edit email emoji_events emoji_objects error error_outline event event_available expand_more expand_less explore extension face favorite favorite_border file_copy file_download file_upload filter_alt filter_list fingerprint flag folder folder_open fullscreen grid_on grid_view group group_add groups help help_outline history home home_work image image_search info insert_drive_file keyboard key language layers light_mode link list list_alt location_on lock lock_open login logout mail mail_outline map menu menu_book mic mic_none mic_off mode_edit monitor movie navigate_before navigate_next notifications notifications_none palette pause pause_circle people person person_add person_outline phone photo photo_camera place play_arrow play_circle print public push_pin radio refresh remove remove_circle report replay restaurant save schedule school search search_off security send settings share shield star star_border star_half stop store support sync tab table tablet tag task thumb_up thumb_down timer today tune upload visibility visibility_off volume_down volume_mute volume_off volume_up warning watch wifi work zoom_in zoom_out`
  .split(/\s+/)
  .filter(Boolean)
  .map((name) => ({ name }));

export const MATERIAL_CATEGORIES = {
  'Toutes': [],
  'Navigation': ['menu', 'arrow', 'chevron', 'navigate', 'home', 'apps', 'dashboard', 'tab', 'navigation', 'expand', 'fullscreen', 'more'],
  'Actions': ['add', 'remove', 'delete', 'edit', 'save', 'download', 'upload', 'share', 'send', 'refresh', 'sync', 'close', 'check', 'done', 'cancel', 'play', 'pause', 'stop', 'print', 'copy', 'content_'],
  'Communication': ['mail', 'email', 'chat', 'comment', 'call', 'phone', 'message', 'send', 'notifications', 'sms', 'forum', 'contact'],
  'Média': ['camera', 'photo', 'image', 'movie', 'music', 'audiotrack', 'mic', 'volume', 'play', 'pause', 'album', 'video', 'radio'],
  'Interface': ['settings', 'tune', 'filter', 'search', 'sort', 'view', 'list', 'grid', 'table', 'keyboard', 'language', 'palette', 'dark_mode', 'light_mode'],
  'Compte & sécurité': ['person', 'account', 'group', 'people', 'login', 'logout', 'lock', 'security', 'shield', 'fingerprint', 'visibility'],
  'Fichiers & contenu': ['file', 'folder', 'article', 'book', 'description', 'attachment', 'archive', 'cloud', 'drive', 'download', 'upload', 'link'],
  'Statut & système': ['error', 'warning', 'info', 'help', 'check_circle', 'verified', 'star', 'favorite', 'bookmark', 'alarm', 'schedule', 'wifi', 'battery', 'bolt', 'cloud'],
};

/* ---- Bibliothèques UI & Liquid Glass ---- */
export const UI_CATEGORIES = {
  all: ['Toutes'],
  material: ['Navigation', 'Actions', 'Communication', 'Média', 'Statut & divers'],
  atelier: ['Toutes', 'Navigation', 'Actions', 'Communication', 'Média', 'Statut & divers'],
  'liquid-glass': ['Navigation', 'Actions', 'Contrôles', 'Surfaces', 'Feedback', 'Fenêtres'],
};

// [catégorie, titre, description, type de démo]
export const LIQUID_COMPONENTS = [
  ['Navigation', 'Tab bar', 'Onglets flottants', 'tab'],
  ['Navigation', 'Toolbar', 'Barre d’outils', 'toolbar'],
  ['Navigation', 'Sidebar', 'Barre latérale', 'sidebar'],
  ['Actions', 'Bouton principal', 'Action importante', 'primary'],
  ['Actions', 'Bouton secondaire', 'Action secondaire', 'secondary'],
  ['Actions', 'Menu', 'Menu contextuel', 'menu'],
  ['Contrôles', 'Switch', 'Interrupteur', 'switch'],
  ['Contrôles', 'Slider', 'Curseur', 'slider'],
  ['Contrôles', 'Segmented control', 'Sélecteur segmenté', 'segmented'],
  ['Contrôles', 'Search field', 'Recherche', 'search'],
  ['Surfaces', 'Card', 'Carte flottante', 'card'],
  ['Surfaces', 'Pill', 'Pastille', 'pill'],
  ['Surfaces', 'Sheet', 'Panneau inférieur', 'sheet'],
  ['Surfaces', 'Popover', 'Popover', 'popover'],
  ['Feedback', 'Badge', 'Badge d’état', 'badge'],
  ['Feedback', 'Progress', 'Progression', 'progress'],
  ['Feedback', 'Toast', 'Notification', 'toast'],
  ['Feedback', 'Loading', 'Chargement', 'loading'],
  ['Fenêtres', 'Modal', 'Fenêtre modale', 'modal'],
  ['Fenêtres', 'Inspector', 'Inspecteur', 'inspector'],
];

// HTML de démonstration pour chaque type de composant Liquid Glass
export const LIQUID_DEMOS = {
  tab: '<span class="lg-pill">Accueil</span><span class="lg-pill">Explorer</span><span class="lg-pill">Profil</span>',
  toolbar: '<button>↶</button><button>✦</button><button>↗</button>',
  sidebar: '<span class="lg-pill">☰ Menu</span><span class="lg-pill">⌕ Recherche</span>',
  primary: '<button class="lg-primary">Continuer</button>',
  secondary: '<button>Annuler</button>',
  menu: '<span class="lg-pill">⋯ Menu</span>',
  switch: '<span class="lg-pill">◉ Activé</span>',
  slider: '<span class="lg-pill" style="width:130px">━━━━●━━</span>',
  segmented: '<span class="lg-pill">Jour · <b>Semaine</b> · Mois</span>',
  search: '<span class="lg-pill">⌕ Rechercher…</span>',
  card: '<span class="lg-pill">Contenu flottant</span>',
  pill: '<span class="lg-pill">Nouveau</span>',
  sheet: '<span class="lg-pill">⌃ Panneau</span>',
  popover: '<span class="lg-pill">Info ⓘ</span>',
  badge: '<span class="lg-pill">● En ligne</span>',
  progress: '<span class="lg-pill">██████░░ 72%</span>',
  toast: '<span class="lg-pill">✓ Enregistré</span>',
  loading: '<span class="lg-pill">◌ Chargement…</span>',
  modal: '<span class="lg-pill">Confirmer · Fermer</span>',
  inspector: '<span class="lg-pill">Inspecteur</span>',
};
