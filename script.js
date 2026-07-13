// script.js - complete application logic with translations
(function() {
    'use strict';

    // ---------- TRANSLATIONS ----------
    const translations = {
        en: {
            nav_home: 'Home',
            nav_dashboard: 'Dashboard',
            nav_beliefs: 'Beliefs',
            nav_ai: 'AI Assistant',
            nav_admin: 'Admin',
            nav_signin: 'Sign In',
            nav_signup: 'Register',
            nav_logout: 'Logout',
            hero_title: "I'm {name}",
            hero_sub: 'Chess · Coding · Nature walks · Writing.',
            hero_dedication: 'Dedicated to {mother} — my greatest supporter ❤️',
            explore_btn: 'Explore',
            join_btn: 'Join',
            features_title: 'Everything {span}in One Place{/span}',
            feature_photo: 'Photo Album',
            feature_photo_desc: 'Memories captured',
            feature_video: 'Videos',
            feature_video_desc: 'Moments in motion',
            feature_doc: 'Documents',
            feature_doc_desc: 'Knowledge & writing',
            feature_beliefs: 'Beliefs',
            feature_beliefs_desc: 'Bible · Quran · Hindu & more',
            feature_ai: 'AI Assistant',
            feature_ai_desc: 'Research & answers',
            feature_wa: 'WhatsApp Auto',
            feature_wa_desc: 'AI replies when I\'m away',
            daily_verse_title: 'Daily {span}Verse{/span}',
            daily_verse_sub: 'Inspiring words every day',
            signin_title: 'Welcome Back',
            signin_sub: 'Sign in to your account',
            signin_btn: 'Sign In',
            signup_title: 'Join the Community',
            signup_sub: 'Create your account',
            signup_btn: 'Create Account',
            forgot_pwd: 'Forgot password?',
            switch_login: 'Already have an account? {link}',
            switch_register: 'Don\'t have an account? {link}',
            dashboard_welcome: '👋 Welcome, {name}',
            role_viewer: 'viewer',
            role_admin: 'admin',
            tab_media: '📁 Media',
            tab_beliefs: '📖 Beliefs',
            tab_ai: '🤖 AI Assistant',
            tab_profile: '⚙️ Profile',
            tab_admin: '⬆ Admin',
            media_all: 'All',
            media_photos: 'Photos',
            media_videos: 'Videos',
            media_docs: 'Documents',
            media_info: 'Click a resource to view online. Download requires payment.',
            belief_bible: '✝ Bible',
            belief_quran: '☪ Quran',
            belief_hindu: '🕉 Hindu',
            belief_buddhism: '☸ Buddhism',
            belief_other: '🌍 Other',
            ai_gen_title: 'AI Verse Generator',
            ai_gen_placeholder: 'Describe a theme (e.g., \'hope\', \'peace\', \'love\')...',
            ai_gen_btn: 'Generate',
            ai_random_btn: 'Random',
            ai_chat_title: 'Multimedia AI Assistant',
            ai_chat_sub: 'Ask about photos, videos, documents, books, research, or any topic.',
            ai_chat_placeholder: 'Ask me anything...',
            ai_chat_send: 'Send',
            profile_settings: 'Account Settings',
            profile_username: 'Username',
            profile_email: 'Email',
            profile_role: 'Role',
            profile_change_pwd: 'Change Password',
            profile_curr_pwd: 'Current Password',
            profile_new_pwd: 'New Password',
            profile_confirm_pwd: 'Confirm New Password',
            profile_update_pwd: 'Update Password',
            profile_lang: 'Language',
            profile_lang_apply: 'Apply Language',
            admin_upload_title: 'Admin — Upload Resources',
            admin_upload_sub: 'Only the admin (Eric Muli) can upload.',
            admin_category: 'Category',
            admin_title: 'Title',
            admin_desc: 'Description',
            admin_url: 'File URL',
            admin_upload_btn: 'Upload Resource',
            admin_stats: 'System Stats',
            admin_total_res: 'Total Resources',
            admin_total_users: 'Total Users',
            admin_users: 'Users',
            wa_status: 'WhatsApp Auto-Reply Status',
            wa_numbers: '+245713868382 · +254753051262',
            wa_offline: '(AI auto-reply active)',
            footer_text: 'Made with ❤️ by {name} · Dedicated to {mother}',
            footer_admin: 'Admin: Eric Muli · All resources uploaded by admin only',
            toast_success: 'Success',
            toast_error: 'Error',
            toast_info: 'Info',
        },
        sw: {
            nav_home: 'Nyumbani',
            nav_dashboard: 'Dashibodi',
            nav_beliefs: 'Imani',
            nav_ai: 'Msaidizi wa AI',
            nav_admin: 'Msimamizi',
            nav_signin: 'Ingia',
            nav_signup: 'Jisajili',
            nav_logout: 'Toka',
            hero_title: 'Mimi ni {name}',
            hero_sub: 'Chess · Coding · Matembezi ya asili · Uandishi.',
            hero_dedication: 'Imetolewa kwa {mother} — msaidizi wangu mkuu ❤️',
            explore_btn: 'Gundua',
            join_btn: 'Jiunge',
            features_title: 'Kila kitu {span}Mahali Pamoja{/span}',
            feature_photo: 'Albamu ya Picha',
            feature_photo_desc: 'Kumbukumbu zilizonaswa',
            feature_video: 'Video',
            feature_video_desc: 'Nyakati katika mwendo',
            feature_doc: 'Nyaraka',
            feature_doc_desc: 'Maarifa na uandishi',
            feature_beliefs: 'Imani',
            feature_beliefs_desc: 'Biblia · Quran · Hindu na mengine',
            feature_ai: 'Msaidizi wa AI',
            feature_ai_desc: 'Utafiti na majibu',
            feature_wa: 'WhatsApp Otomatiki',
            feature_wa_desc: 'AI inajibu nikiwa mbali',
            daily_verse_title: 'Aya ya {span}Kila Siku{/span}',
            daily_verse_sub: 'Maneno yenye msukumo kila siku',
            signin_title: 'Karibu Tena',
            signin_sub: 'Ingia kwenye akaunti yako',
            signin_btn: 'Ingia',
            signup_title: 'Jiunge na Jumuiya',
            signup_sub: 'Unda akaunti yako',
            signup_btn: 'Unda Akaunti',
            forgot_pwd: 'Umesahau nenosiri?',
            switch_login: 'Tayari una akaunti? {link}',
            switch_register: 'Huna akaunti? {link}',
            dashboard_welcome: '👋 Karibu, {name}',
            role_viewer: 'mtazamaji',
            role_admin: 'msimamizi',
            tab_media: '📁 Vyombo vya Habari',
            tab_beliefs: '📖 Imani',
            tab_ai: '🤖 Msaidizi wa AI',
            tab_profile: '⚙️ Profaili',
            tab_admin: '⬆ Msimamizi',
            media_all: 'Zote',
            media_photos: 'Picha',
            media_videos: 'Video',
            media_docs: 'Nyaraka',
            media_info: 'Bonyeza rasilimali kuitazama mtandaoni. Kupakua kunahitaji malipo.',
            belief_bible: '✝ Biblia',
            belief_quran: '☪ Quran',
            belief_hindu: '🕉 Hindu',
            belief_buddhism: '☸ Ubudha',
            belief_other: '🌍 Nyingine',
            ai_gen_title: 'Kizazi cha Aya cha AI',
            ai_gen_placeholder: 'Eleza mada (mfano \'tumaini\', \'amani\', \'upendo\')...',
            ai_gen_btn: 'Zalisha',
            ai_random_btn: 'Nasibu',
            ai_chat_title: 'Msaidizi wa Vyombo vya Habari wa AI',
            ai_chat_sub: 'Uliza kuhusu picha, video, nyaraka, vitabu, utafiti, au mada yoyote.',
            ai_chat_placeholder: 'Niulize chochote...',
            ai_chat_send: 'Tuma',
            profile_settings: 'Mipangilio ya Akaunti',
            profile_username: 'Jina la mtumiaji',
            profile_email: 'Barua pepe',
            profile_role: 'Nafasi',
            profile_change_pwd: 'Badilisha Nenosiri',
            profile_curr_pwd: 'Nenosiri la sasa',
            profile_new_pwd: 'Nenosiri mpya',
            profile_confirm_pwd: 'Thibitisha nenosiri mpya',
            profile_update_pwd: 'Sasisha Nenosiri',
            profile_lang: 'Lugha',
            profile_lang_apply: 'Weka Lugha',
            admin_upload_title: 'Msimamizi — Pakia Rasilimali',
            admin_upload_sub: 'Msimamizi pekee (Eric Muli) anaweza kupakia.',
            admin_category: 'Kategoria',
            admin_title: 'Kichwa',
            admin_desc: 'Maelezo',
            admin_url: 'URL ya Faili',
            admin_upload_btn: 'Pakia Rasilimali',
            admin_stats: 'Takwimu za Mfumo',
            admin_total_res: 'Jumla ya Rasilimali',
            admin_total_users: 'Jumla ya Watumiaji',
            admin_users: 'Watumiaji',
            wa_status: 'Hali ya Kujibu Otomatiki kwa WhatsApp',
            wa_numbers: '+245713868382 · +254753051262',
            wa_offline: '(AI inajibu kiotomatiki)',
            footer_text: 'Imetengenezwa kwa ❤️ na {name} · Imetolewa kwa {mother}',
            footer_admin: 'Msimamizi: Eric Muli · Rasilimali zote zinapakiwa na msimamizi pekee',
            toast_success: 'Imefanikiwa',
            toast_error: 'Hitilafu',
            toast_info: 'Taarifa',
        },
        fr: {
            nav_home: 'Accueil',
            nav_dashboard: 'Tableau de bord',
            nav_beliefs: 'Croyances',
            nav_ai: 'Assistant IA',
            nav_admin: 'Admin',
            nav_signin: 'Se connecter',
            nav_signup: "S'inscrire",
            nav_logout: 'Déconnexion',
            hero_title: 'Je suis {name}',
            hero_sub: 'Échecs · Code · Promenades en nature · Écriture.',
            hero_dedication: 'Dédié à {mother} — mon plus grand soutien ❤️',
            explore_btn: 'Explorer',
            join_btn: 'Rejoindre',
            features_title: 'Tout {span}en un seul lieu{/span}',
            feature_photo: 'Album photo',
            feature_photo_desc: 'Souvenirs capturés',
            feature_video: 'Vidéos',
            feature_video_desc: 'Moments en mouvement',
            feature_doc: 'Documents',
            feature_doc_desc: 'Savoir et écrits',
            feature_beliefs: 'Croyances',
            feature_beliefs_desc: 'Bible · Coran · Hindouisme et plus',
            feature_ai: 'Assistant IA',
            feature_ai_desc: 'Recherche et réponses',
            feature_wa: 'WhatsApp Auto',
            feature_wa_desc: "L'IA répond quand je suis absent",
            daily_verse_title: 'Verset {span}du jour{/span}',
            daily_verse_sub: 'Des paroles inspirantes chaque jour',
            signin_title: 'Bon retour',
            signin_sub: 'Connectez-vous à votre compte',
            signin_btn: 'Se connecter',
            signup_title: 'Rejoignez la communauté',
            signup_sub: 'Créez votre compte',
            signup_btn: 'Créer un compte',
            forgot_pwd: 'Mot de passe oublié ?',
            switch_login: 'Vous avez déjà un compte ? {link}',
            switch_register: "Vous n'avez pas de compte ? {link}",
            dashboard_welcome: '👋 Bienvenue, {name}',
            role_viewer: 'visiteur',
            role_admin: 'administrateur',
            tab_media: '📁 Médias',
            tab_beliefs: '📖 Croyances',
            tab_ai: '🤖 Assistant IA',
            tab_profile: '⚙️ Profil',
            tab_admin: '⬆ Admin',
            media_all: 'Tout',
            media_photos: 'Photos',
            media_videos: 'Vidéos',
            media_docs: 'Documents',
            media_info: 'Cliquez sur une ressource pour la consulter en ligne. Le téléchargement nécessite un paiement.',
            belief_bible: '✝ Bible',
            belief_quran: '☪ Coran',
            belief_hindu: '🕉 Hindouisme',
            belief_buddhism: '☸ Bouddhisme',
            belief_other: '🌍 Autre',
            ai_gen_title: 'Générateur de versets IA',
            ai_gen_placeholder: 'Décrivez un thème (ex. \'espoir\', \'paix\', \'amour\')...',
            ai_gen_btn: 'Générer',
            ai_random_btn: 'Aléatoire',
            ai_chat_title: 'Assistant Multimédia IA',
            ai_chat_sub: 'Posez des questions sur les photos, vidéos, documents, livres, recherches, ou tout sujet.',
            ai_chat_placeholder: 'Demandez-moi n\'importe quoi...',
            ai_chat_send: 'Envoyer',
            profile_settings: 'Paramètres du compte',
            profile_username: 'Nom d\'utilisateur',
            profile_email: 'E-mail',
            profile_role: 'Rôle',
            profile_change_pwd: 'Changer le mot de passe',
            profile_curr_pwd: 'Mot de passe actuel',
            profile_new_pwd: 'Nouveau mot de passe',
            profile_confirm_pwd: 'Confirmer le nouveau mot de passe',
            profile_update_pwd: 'Mettre à jour',
            profile_lang: 'Langue',
            profile_lang_apply: 'Appliquer',
            admin_upload_title: 'Admin — Téléverser des ressources',
            admin_upload_sub: 'Seul l\'administrateur (Eric Muli) peut téléverser.',
            admin_category: 'Catégorie',
            admin_title: 'Titre',
            admin_desc: 'Description',
            admin_url: 'URL du fichier',
            admin_upload_btn: 'Téléverser',
            admin_stats: 'Statistiques système',
            admin_total_res: 'Total des ressources',
            admin_total_users: 'Total des utilisateurs',
            admin_users: 'Utilisateurs',
            wa_status: 'Statut de réponse automatique WhatsApp',
            wa_numbers: '+245713868382 · +254753051262',
            wa_offline: '(Réponse IA active)',
            footer_text: 'Fait avec ❤️ par {name} · Dédié à {mother}',
            footer_admin: 'Admin: Eric Muli · Toutes les ressources sont téléversées par l\'admin',
            toast_success: 'Succès',
            toast_error: 'Erreur',
            toast_info: 'Info',
        },
        es: {
            nav_home: 'Inicio',
            nav_dashboard: 'Panel',
            nav_beliefs: 'Creencias',
            nav_ai: 'Asistente IA',
            nav_admin: 'Admin',
            nav_signin: 'Iniciar sesión',
            nav_signup: 'Registrarse',
            nav_logout: 'Cerrar sesión',
            hero_title: 'Soy {name}',
            hero_sub: 'Ajedrez · Programación · Paseos por la naturaleza · Escritura.',
            hero_dedication: 'Dedicado a {mother} — mi mayor apoyo ❤️',
            explore_btn: 'Explorar',
            join_btn: 'Unirse',
            features_title: 'Todo {span}en un solo lugar{/span}',
            feature_photo: 'Álbum de fotos',
            feature_photo_desc: 'Recuerdos capturados',
            feature_video: 'Videos',
            feature_video_desc: 'Momentos en movimiento',
            feature_doc: 'Documentos',
            feature_doc_desc: 'Conocimiento y escritura',
            feature_beliefs: 'Creencias',
            feature_beliefs_desc: 'Biblia · Corán · Hinduismo y más',
            feature_ai: 'Asistente IA',
            feature_ai_desc: 'Investigación y respuestas',
            feature_wa: 'WhatsApp Auto',
            feature_wa_desc: 'La IA responde cuando estoy ausente',
            daily_verse_title: 'Versículo {span}del día{/span}',
            daily_verse_sub: 'Palabras inspiradoras cada día',
            signin_title: 'Bienvenido de nuevo',
            signin_sub: 'Inicia sesión en tu cuenta',
            signin_btn: 'Iniciar sesión',
            signup_title: 'Únete a la comunidad',
            signup_sub: 'Crea tu cuenta',
            signup_btn: 'Crear cuenta',
            forgot_pwd: '¿Olvidaste tu contraseña?',
            switch_login: '¿Ya tienes una cuenta? {link}',
            switch_register: '¿No tienes cuenta? {link}',
            dashboard_welcome: '👋 Bienvenido, {name}',
            role_viewer: 'visitante',
            role_admin: 'administrador',
            tab_media: '📁 Multimedia',
            tab_beliefs: '📖 Creencias',
            tab_ai: '🤖 Asistente IA',
            tab_profile: '⚙️ Perfil',
            tab_admin: '⬆ Admin',
            media_all: 'Todo',
            media_photos: 'Fotos',
            media_videos: 'Videos',
            media_docs: 'Documentos',
            media_info: 'Haz clic en un recurso para verlo en línea. La descarga requiere pago.',
            belief_bible: '✝ Biblia',
            belief_quran: '☪ Corán',
            belief_hindu: '🕉 Hinduismo',
            belief_buddhism: '☸ Budismo',
            belief_other: '🌍 Otro',
            ai_gen_title: 'Generador de versículos IA',
            ai_gen_placeholder: 'Describe un tema (ej. \'esperanza\', \'paz\', \'amor\')...',
            ai_gen_btn: 'Generar',
            ai_random_btn: 'Aleatorio',
            ai_chat_title: 'Asistente Multimedia IA',
            ai_chat_sub: 'Pregunta sobre fotos, videos, documentos, libros, investigaciones o cualquier tema.',
            ai_chat_placeholder: 'Pregunta lo que quieras...',
            ai_chat_send: 'Enviar',
            profile_settings: 'Configuración de cuenta',
            profile_username: 'Nombre de usuario',
            profile_email: 'Correo electrónico',
            profile_role: 'Rol',
            profile_change_pwd: 'Cambiar contraseña',
            profile_curr_pwd: 'Contraseña actual',
            profile_new_pwd: 'Nueva contraseña',
            profile_confirm_pwd: 'Confirmar nueva contraseña',
            profile_update_pwd: 'Actualizar contraseña',
            profile_lang: 'Idioma',
            profile_lang_apply: 'Aplicar idioma',
            admin_upload_title: 'Admin — Subir recursos',
            admin_upload_sub: 'Solo el administrador (Eric Muli) puede subir.',
            admin_category: 'Categoría',
            admin_title: 'Título',
            admin_desc: 'Descripción',
            admin_url: 'URL del archivo',
            admin_upload_btn: 'Subir recurso',
            admin_stats: 'Estadísticas del sistema',
            admin_total_res: 'Total de recursos',
            admin_total_users: 'Total de usuarios',
            admin_users: 'Usuarios',
            wa_status: 'Estado de respuesta automática de WhatsApp',
            wa_numbers: '+245713868382 · +254753051262',
            wa_offline: '(Respuesta IA activa)',
            footer_text: 'Hecho con ❤️ por {name} · Dedicado a {mother}',
            footer_admin: 'Admin: Eric Muli · Todos los recursos son subidos por el admin',
            toast_success: 'Éxito',
            toast_error: 'Error',
            toast_info: 'Información',
        },
        ar: {
            nav_home: 'الرئيسية',
            nav_dashboard: 'لوحة التحكم',
            nav_beliefs: 'المعتقدات',
            nav_ai: 'مساعد الذكاء الاصطناعي',
            nav_admin: 'المشرف',
            nav_signin: 'تسجيل الدخول',
            nav_signup: 'التسجيل',
            nav_logout: 'تسجيل الخروج',
            hero_title: 'أنا {name}',
            hero_sub: 'شطرنج · برمجة · مشي في الطبيعة · كتابة.',
            hero_dedication: 'مهداة إلى {mother} — أعظم داعم لي ❤️',
            explore_btn: 'استكشف',
            join_btn: 'انضم',
            features_title: 'كل شيء {span}في مكان واحد{/span}',
            feature_photo: 'ألبوم الصور',
            feature_photo_desc: 'ذكريات مصورة',
            feature_video: 'فيديوهات',
            feature_video_desc: 'لحظات متحركة',
            feature_doc: 'المستندات',
            feature_doc_desc: 'المعرفة والكتابة',
            feature_beliefs: 'المعتقدات',
            feature_beliefs_desc: 'الكتاب المقدس · القرآن · الهندوسية والمزيد',
            feature_ai: 'مساعد الذكاء الاصطناعي',
            feature_ai_desc: 'البحث والإجابات',
            feature_wa: 'واتساب التلقائي',
            feature_wa_desc: 'يرد الذكاء الاصطناعي عندما أكون بعيداً',
            daily_verse_title: 'آية {span}اليوم{/span}',
            daily_verse_sub: 'كلمات ملهمة كل يوم',
            signin_title: 'مرحباً بعودتك',
            signin_sub: 'سجل الدخول إلى حسابك',
            signin_btn: 'تسجيل الدخول',
            signup_title: 'انضم إلى المجتمع',
            signup_sub: 'أنشئ حسابك',
            signup_btn: 'إنشاء حساب',
            forgot_pwd: 'هل نسيت كلمة المرور؟',
            switch_login: 'هل لديك حساب بالفعل؟ {link}',
            switch_register: 'ليس لديك حساب؟ {link}',
            dashboard_welcome: '👋 مرحباً، {name}',
            role_viewer: 'زائر',
            role_admin: 'مشرف',
            tab_media: '📁 الوسائط',
            tab_beliefs: '📖 المعتقدات',
            tab_ai: '🤖 مساعد الذكاء الاصطناعي',
            tab_profile: '⚙️ الملف الشخصي',
            tab_admin: '⬆ المشرف',
            media_all: 'الكل',
            media_photos: 'الصور',
            media_videos: 'الفيديوهات',
            media_docs: 'المستندات',
            media_info: 'انقر على مورد لعرضه عبر الإنترنت. التنزيل يتطلب الدفع.',
            belief_bible: '✝ الكتاب المقدس',
            belief_quran: '☪ القرآن',
            belief_hindu: '🕉 الهندوسية',
            belief_buddhism: '☸ البوذية',
            belief_other: '🌍 أخرى',
            ai_gen_title: 'مولد الآيات بالذكاء الاصطناعي',
            ai_gen_placeholder: 'صف موضوعاً (مثال \'الأمل\'، \'السلام\'، \'الحب\')...',
            ai_gen_btn: 'إنشاء',
            ai_random_btn: 'عشوائي',
            ai_chat_title: 'مساعد الوسائط المتعددة بالذكاء الاصطناعي',
            ai_chat_sub: 'اسأل عن الصور، الفيديوهات، المستندات، الكتب، الأبحاث، أو أي موضوع.',
            ai_chat_placeholder: 'اسألني أي شيء...',
            ai_chat_send: 'إرسال',
            profile_settings: 'إعدادات الحساب',
            profile_username: 'اسم المستخدم',
            profile_email: 'البريد الإلكتروني',
            profile_role: 'الدور',
            profile_change_pwd: 'تغيير كلمة المرور',
            profile_curr_pwd: 'كلمة المرور الحالية',
            profile_new_pwd: 'كلمة المرور الجديدة',
            profile_confirm_pwd: 'تأكيد كلمة المرور الجديدة',
            profile_update_pwd: 'تحديث كلمة المرور',
            profile_lang: 'اللغة',
            profile_lang_apply: 'تطبيق اللغة',
            admin_upload_title: 'المشرف — رفع الموارد',
            admin_upload_sub: 'فقط المشرف (Eric Muli) يمكنه الرفع.',
            admin_category: 'التصنيف',
            admin_title: 'العنوان',
            admin_desc: 'الوصف',
            admin_url: 'رابط الملف',
            admin_upload_btn: 'رفع المورد',
            admin_stats: 'إحصائيات النظام',
            admin_total_res: 'إجمالي الموارد',
            admin_total_users: 'إجمالي المستخدمين',
            admin_users: 'المستخدمين',
            wa_status: 'حالة الرد التلقائي على واتساب',
            wa_numbers: '+245713868382 · +254753051262',
            wa_offline: '(الرد التلقائي بالذكاء الاصطناعي نشط)',
            footer_text: 'صنع بـ ❤️ بواسطة {name} · مهداة إلى {mother}',
            footer_admin: 'المشرف: Eric Muli · جميع الموارد مرفوعة بواسطة المشرف فقط',
            toast_success: 'نجاح',
            toast_error: 'خطأ',
            toast_info: 'معلومات',
        }
    };

    // ---------- DATA ----------
    let users = JSON.parse(localStorage.getItem('em_users')) || [];
    let resources = JSON.parse(localStorage.getItem('em_resources')) || [];
    let currentUser = JSON.parse(sessionStorage.getItem('em_current_user')) || null;
    let currentLang = localStorage.getItem('em_lang') || CONFIG.DEFAULT_LANG;

    // Ensure admin exists
    const adminExists = users.some(u => u.username === CONFIG.ADMIN_USERNAME);
    if (!adminExists) {
        users.push({
            id: 'admin_001',
            username: CONFIG.ADMIN_USERNAME,
            password: CONFIG.ADMIN_PASSWORD,
            email: CONFIG.ADMIN_EMAIL,
            fullname: CONFIG.ADMIN_FULLNAME,
            role: 'admin',
            lang: CONFIG.DEFAULT_LANG,
            created: Date.now()
        });
        localStorage.setItem('em_users', JSON.stringify(users));
    }

    // Default resources
    if (resources.length === 0) {
        resources = [
            { id: 'r1', category: 'photo', title: 'Sunset at the Lake', desc: 'Beautiful sunset view',
                url: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22300%22 height=%22200%22 viewBox=%220 0 300 200%22%3E%3Crect width=%22300%22 height=%22200%22 fill=%22%2313182B%22/%3E%3Ccircle cx=%22250%22 cy=%22150%22 r=%2280%22 fill=%22%23F59E0B%22 opacity=%220.4%22/%3E%3Ccircle cx=%2250%22 cy=%22120%22 r=%2260%22 fill=%22%23EC4899%22 opacity=%220.3%22/%3E%3Ctext x=%22150%22 y=%22110%22 text-anchor=%22middle%22 fill=%22%23F1F5F9%22 font-size=%2216%22 font-family=%22Inter%22%3E🌅 Sunset%3C/text%3E%3C/svg%3E',
                uploadedBy: CONFIG.ADMIN_USERNAME, uploadedAt: Date.now() - 86400000 },
            { id: 'r2', category: 'video', title: 'Coding Session', desc: 'Live coding in progress',
                url: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22300%22 height=%22200%22 viewBox=%220 0 300 200%22%3E%3Crect width=%22300%22 height=%22200%22 fill=%22%2313182B%22/%3E%3Crect x=%2240%22 y=%2240%22 width=%22220%22 height=%22120%22 rx=%228%22 fill=%22%231A2140%22/%3E%3Ctext x=%22150%22 y=%22110%22 text-anchor=%22middle%22 fill=%22%236C3CE1%22 font-size=%2230%22 font-family=%22Inter%22%3E▶%3C/text%3E%3Ctext x=%22150%22 y=%22140%22 text-anchor=%22middle%22 fill=%22%2394A3B8%22 font-size=%2212%22 font-family=%22Inter%22%3ECoding Session%3C/text%3E%3C/svg%3E',
                uploadedBy: CONFIG.ADMIN_USERNAME, uploadedAt: Date.now() - 172800000 },
            { id: 'r3', category: 'document', title: 'The Art of Chess', desc: 'Strategic guide to chess',
                url: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22300%22 height=%22200%22 viewBox=%220 0 300 200%22%3E%3Crect width=%22300%22 height=%22200%22 fill=%22%2313182B%22/%3E%3Ctext x=%22150%22 y=%2290%22 text-anchor=%22middle%22 fill=%22%23F59E0B%22 font-size=%2248%22 font-family=%22Inter%22%3E♛%3C/text%3E%3Ctext x=%22150%22 y=%22130%22 text-anchor=%22middle%22 fill=%22%23F1F5F9%22 font-size=%2216%22 font-family=%22Inter%22%3EChess Guide%3C/text%3E%3C/svg%3E',
                uploadedBy: CONFIG.ADMIN_USERNAME, uploadedAt: Date.now() - 259200000 },
            { id: 'r4', category: 'photo', title: 'Nature Walk', desc: 'Peaceful forest trail',
                url: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22300%22 height=%22200%22 viewBox=%220 0 300 200%22%3E%3Crect width=%22300%22 height=%22200%22 fill=%22%2313182B%22/%3E%3Ccircle cx=%2260%22 cy=%22120%22 r=%2250%22 fill=%22%2322C55E%22 opacity=%220.3%22/%3E%3Ccircle cx=%22240%22 cy=%22100%22 r=%2260%22 fill=%22%233B82F6%22 opacity=%220.3%22/%3E%3Ctext x=%22150%22 y=%22110%22 text-anchor=%22middle%22 fill=%22%23F1F5F9%22 font-size=%2218%22 font-family=%22Inter%22%3E🌿 Nature%3C/text%3E%3C/svg%3E',
                uploadedBy: CONFIG.ADMIN_USERNAME, uploadedAt: Date.now() - 345600000 }
        ];
        localStorage.setItem('em_resources', JSON.stringify(resources));
    }
    // ---------- HELPERS ----------
    function saveUsers() { localStorage.setItem('em_users', JSON.stringify(users)); }

    function saveResources() { localStorage.setItem('em_resources', JSON.stringify(resources)); }

    function setCurrentUser(u) {
        currentUser = u;
        if (u) {
            sessionStorage.setItem('em_current_user', JSON.stringify(u));
            if (u.lang) { currentLang = u.lang;
                localStorage.setItem('em_lang', u.lang); }
        } else {
            sessionStorage.removeItem('em_current_user');
        }
    }

    function toast(msg, type = 'info') {
        const c = document.getElementById('toastContainer');
        if (!c) return;
        const el = document.createElement('div');
        el.className = `toast ${type}`;
        el.textContent = msg;
        c.appendChild(el);
        setTimeout(() => { el.style.opacity = '0';
            setTimeout(() => el.remove(), 300); }, 3500);
    }

    function generateId() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

    function getTranslation(key, placeholders = {}) {
        const langData = translations[currentLang] || translations.en;
        let text = langData[key] || key;
        for (const [k, v] of Object.entries(placeholders)) {
            text = text.replace(`{${k}}`, v);
        }
        // Handle span placeholders for HTML
        if (key.includes('span')) {
            // specific handling for features title etc.
        }
        return text;
    }

    function applyLanguage() {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.dataset.i18n;
            const placeholders = {};
            // extract any data attributes like data-i18n-placeholder-name="value"
            for (const attr of el.attributes) {
                if (attr.name.startsWith('data-i18n-')) {
                    const pKey = attr.name.replace('data-i18n-', '');
                    placeholders[pKey] = attr.value;
                }
            }
            const text = getTranslation(key, placeholders);
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                if (el.placeholder !== undefined) {
                    el.placeholder = text;
                } else {
                    el.value = text;
                }
            } else if (el.tagName === 'BUTTON') {
                el.innerHTML = text;
            } else {
                // For innerHTML, we need to handle spans
                if (text.includes('{span}')) {
                    const parts = text.split(/\{span\}|\{\/span\}/);
                    el.innerHTML = parts.map((p, i) => i % 2 === 1 ? `<span>${p}</span>` : p).join('');
                } else {
                    el.textContent = text;
                }
            }
        });
        // Update WhatsApp status
        document.querySelectorAll('.wa-status').forEach(el => {
            const numbers = CONFIG.WHATSAPP_NUMBERS.join(' · ');
            const offline = getTranslation('wa_offline');
            el.innerHTML =
                `<i class="fab fa-whatsapp"></i> <span>${numbers}</span> <span class="offline">${offline}</span>`;
        });
        // Update footer
        const footer = document.querySelector('footer');
        if (footer) {
            const name = CONFIG.ADMIN_FULLNAME;
            const mother = 'Faith Kaluki';
            const footerText = getTranslation('footer_text', { name, mother });
            const adminText = getTranslation('footer_admin');
            footer.innerHTML =
                `<div class="container"><p>${footerText}<br/><span style="font-size:0.8rem;color:var(--text-muted);">${adminText}</span></p></div>`;
        }
    }

    // ---------- RENDER FUNCTIONS ----------
    function renderMediaGrid(filter = 'all') {
        const grid = document.getElementById('mediaGrid');
        if (!grid) return;
        let items = resources;
        if (filter !== 'all') items = items.filter(r => r.category === filter);
        if (items.length === 0) {
            grid.innerHTML =
                `<p style="color:var(--text-muted);grid-column:1/-1;text-align:center;padding:40px 0;">${getTranslation('media_info')}</p>`;
            return;
        }
        grid.innerHTML = items.map(r => `
              <div class="media-item">
                <div class="thumb" style="background:${r.category === 'photo' ? '#1A2140' : r.category === 'video' ? '#2D1A40' : '#1A2D40'};">
                  ${r.category === 'photo' ? '📷' : r.category === 'video' ? '🎬' : '📄'}
                </div>
                <div class="info">
                  <h5>${r.title}</h5>
                  <p>${r.desc || ''}</p>
                  <div class="actions">
                    <button class="btn btn-sm btn-outline view-resource" data-id="${r.id}"><i class="fas fa-eye"></i> ${getTranslation('media_view') || 'View'}</button>
                    <button class="btn btn-sm download-resource" data-id="${r.id}"><i class="fas fa-download"></i> ${getTranslation('media_download') || 'Download'}</button>
                  </div>
                </div>
              </div>
            `).join('');

        document.querySelectorAll('.view-resource').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = this.dataset.id;
                const res = resources.find(r => r.id === id);
                if (res) {
                    toast(`📄 ${getTranslation('viewing')}: ${res.title} (${getTranslation('online_only')})`, 'info');
                    window.open(res.url, '_blank');
                }
            });
        });

        document.querySelectorAll('.download-resource').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = this.dataset.id;
                const res = resources.find(r => r.id === id);
                if (res) {
                    toast(`💳 ${getTranslation('payment_required')} "${res.title}". ${getTranslation('contact_admin')}`, 'error');
                }
            });
        });
    }

    function renderBeliefVerse(belief = 'bible', containerId = 'beliefContent') {
        const verses = {
            bible: [
                { text: 'For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.',
                    ref: 'John 3:16' },
                { text: 'The Lord is my shepherd; I shall not want.', ref: 'Psalm 23:1' },
                { text: 'Faith is the substance of things hoped for, the evidence of things not seen.',
                    ref: 'Hebrews 11:1' },
                { text: 'I can do all things through Christ who strengthens me.', ref: 'Philippians 4:13' },
                { text: 'For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future.',
                    ref: 'Jeremiah 29:11' }
            ],
            quran: [
                { text: 'So verily, with hardship, there is ease.', ref: 'Quran 94:5' },
                { text: 'And whoever puts their trust in Allah, He is sufficient for them.',
                    ref: 'Quran 65:3' },
                { text: 'And We have certainly made the Quran easy to remember, so is there any who will remember?',
                    ref: 'Quran 54:17' },
                { text: 'Peace be upon you for what you patiently endured. And excellent is the final home.',
                    ref: 'Quran 13:24' }
            ],
            hindu: [
                { text: 'The soul is neither born, nor does it ever die; nor having once existed, does it ever cease to be.',
                    ref: 'Bhagavad Gita 2:20' },
                { text: 'You have the right to perform your prescribed duties, but you are not entitled to the fruits of your actions.',
                    ref: 'Bhagavad Gita 2:47' },
                { text: 'The mind is restless, turbulent, strong, and very difficult to control, just like the wind.',
                    ref: 'Bhagavad Gita 6:34' }
            ],
            buddhism: [
                { text: 'The mind is everything. What you think you become.', ref: 'Buddha' },
                { text: 'Peace comes from within. Do not seek it without.', ref: 'Buddha' },
                { text: 'Thousands of candles can be lit from a single candle, and the life of the candle will not be shortened.',
                    ref: 'Buddha' }
            ],
            other: [
                { text: 'In the end, only three things matter: how much you loved, how gently you lived, and how gracefully you let go of things not meant for you.',
                    ref: 'Anonymous' },
                { text: 'The universe is full of magical things, patiently waiting for our wits to grow sharper.',
                    ref: 'Eden Phillpotts' },
                { text: 'What you seek is seeking you.', ref: 'Rumi' }
            ]
        };

        const list = verses[belief] || verses.bible;
        const idx = Math.floor(Math.random() * list.length);
        const v = list[idx];

        const container = document.getElementById(containerId);
        if (!container) return;
        const card = container.querySelector('.verse-card');
        if (card) {
            const textEl = card.querySelector('.verse-text');
            const refEl = card.querySelector('.verse-ref');
            if (textEl) textEl.textContent = `"${v.text}"`;
            if (refEl) refEl.innerHTML = `— <strong>${v.ref}</strong> · ${belief.charAt(0).toUpperCase() + belief.slice(1)}`;
        }

        const stText = document.getElementById('beliefVerseTextStandalone');
        const stRef = document.getElementById('beliefVerseRefStandalone');
        if (stText) stText.textContent = `"${v.text}"`;
        if (stRef) stRef.textContent = v.ref;
    }

    function updateUI() {
        const isLoggedIn = !!currentUser;
        const isAdmin = isLoggedIn && currentUser.role === 'admin';
     // Nav
        const loginBtn = document.getElementById('loginNavBtn');
        const logoutBtn = document.getElementById('logoutNavBtn');
        const adminNav = document.getElementById('adminNavLink');
        if (loginBtn) loginBtn.classList.toggle('hidden', isLoggedIn);
        if (logoutBtn) logoutBtn.classList.toggle('hidden', !isLoggedIn);
        if (adminNav) adminNav.classList.toggle('hidden', !isAdmin);

        // Dashboard header
        const dashName = document.getElementById('dashUserName');
        const dashRole = document.getElementById('dashUserRole');
        const dashBadgeName = document.getElementById('dashBadgeName');
        const dashBadgeRole = document.getElementById('dashBadgeRole');
        const adminTab = document.getElementById('adminTabBtn');
        if (dashName) dashName.textContent = isLoggedIn ? currentUser.fullname || currentUser.username : 'Guest';
        if (dashRole) dashRole.textContent = `Role: ${isLoggedIn ? currentUser.role : 'viewer'}`;
        if (dashBadgeName) dashBadgeName.textContent = isLoggedIn ? currentUser.username : 'Guest';
        if (dashBadgeRole) dashBadgeRole.textContent = isLoggedIn ? currentUser.role : 'viewer';
        if (adminTab) adminTab.classList.toggle('hidden', !isAdmin);

        // Profile fields
        const pUser = document.getElementById('profileUsername');
        const pEmail = document.getElementById('profileEmail');
        const pRole = document.getElementById('profileRole');
        if (pUser) pUser.value = isLoggedIn ? currentUser.username : '';
        if (pEmail) pEmail.value = isLoggedIn ? currentUser.email : '';
        if (pRole) pRole.value = isLoggedIn ? currentUser.role : '';

        // Admin stats
        if (isAdmin) {
            const totalRes = document.getElementById('adminTotalResources');
            const totalUsers = document.getElementById('adminTotalUsers');
            const userCount = document.getElementById('adminUserCount');
            if (totalRes) totalRes.textContent = resources.length;
            if (totalUsers) totalUsers.textContent = users.length;
            if (userCount) userCount.textContent = users.length;
            const userList = document.getElementById('adminUserList');
            if (userList) {
                userList.innerHTML = users.map(u =>
                    `<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid var(--border);font-size:0.9rem;">
                                <span>${u.username} ${u.role === 'admin' ? '👑' : ''}</span>
                                <span style="color:var(--text-muted);">${u.role}</span>
                            </div>`
                ).join('');
            }
        }

        // Media grid
        renderMediaGrid('all');
        // Daily verse on index
        const dailyPreview = document.getElementById('dailyVersePreview');
        if (dailyPreview) {
            const verses = [
                { text: 'For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future.',
                    ref: 'Jeremiah 29:11' },
                { text: 'The Lord is my shepherd; I shall not want.', ref: 'Psalm 23:1' },
                { text: 'Faith is the substance of things hoped for, the evidence of things not seen.',
                    ref: 'Hebrews 11:1' }
            ];
            const v = verses[Math.floor(Math.random() * verses.length)];
            const textEl = dailyPreview.querySelector('.verse-text');
            const refEl = dailyPreview.querySelector('.verse-ref');
            if (textEl) textEl.textContent = `"${v.text}"`;
            if (refEl) refEl.innerHTML = `— <strong>${v.ref}</strong>`;
        }

        // Beliefs in dashboard
        renderBeliefVerse('bible', 'beliefContent');

        // Language selector
        const langSelect = document.getElementById('profileLang');
        if (langSelect) langSelect.value = currentLang;

        // Apply translations
        applyLanguage();
    }

    // ---------- NAVIGATION ----------
    function navigateTo(page) {
        // Hide all pages
        document.querySelectorAll('[id^="page"]').forEach(el => el.classList.add('hidden'));

        const pageMap = {
            home: 'pageHome',
            dashboard: 'pageDashboard',
            beliefs: 'pageBeliefs',
            'ai-assistant': 'pageAIAssistant',
            admin: 'pageAdmin',
            login: 'pageLogin',
            register: 'pageRegister'
        };

        const target = pageMap[page] || 'pageHome';
        const el = document.getElementById(target);
        if (el) el.classList.remove('hidden');

        // Update nav active
        document.querySelectorAll('.nav-links a[data-page]').forEach(a => {
            a.classList.toggle('active', a.dataset.page === page);
        });

        window.scrollTo({ top: 0, behavior: 'smooth' });

        if (page === 'dashboard') {
            renderMediaGrid('all');
            renderBeliefVerse('bible', 'beliefContent');
            updateUI();
        }
        if (page === 'beliefs') {
            renderBeliefVerse('bible', 'beliefContentStandalone');
        }
        if (page === 'admin') {
            updateUI();
        }
    }

    // ---------- EVENT BINDINGS ----------
    function init() {
        // ---- Nav clicks ----
        document.querySelectorAll('.nav-links a[data-page]').forEach(a => {
            a.addEventListener('click', function(e) {
                e.preventDefault();
                const page = this.dataset.page;
                if (page === 'login' && currentUser) { toast(getTranslation('already_logged_in') || 'Already logged in.',
                        'info'); return; }
                if (page === 'register' && currentUser) { toast(getTranslation('already_logged_in') || 'Already logged in.',
                        'info'); return; }
                if (page === 'dashboard' && !currentUser) { toast(getTranslation('please_signin') || 'Please sign in first.',
                        'error');
                    navigateTo('login'); return; }
                if (page === 'admin' && (!currentUser || currentUser.role !== 'admin')) { toast(getTranslation(
                        'access_denied') || 'Access denied. Admin only.', 'error'); return; }
                navigateTo(page);
                document.getElementById('navLinks')?.classList.remove('open');
            });
        });

        // Logo click
        document.getElementById('logoLink')?.addEventListener('click', function(e) {
            e.preventDefault();
            navigateTo('home');
        });

        // Mobile toggle
        document.getElementById('mobileToggle')?.addEventListener('click', function() {
            document.getElementById('navLinks')?.classList.toggle('open');
        });

        // ---- Login form ----
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const username = document.getElementById('loginUsername').value.trim();
                const password = document.getElementById('loginPassword').value.trim();
                const lang = document.getElementById('loginLang').value;

                const user = users.find(u => (u.username === username || u.email === username) && u.password ===
                    password);
                if (!user) {
                    toast(getTranslation('invalid_credentials') || 'Invalid credentials.', 'error');
                    return;
                }
                user.lang = lang;
                setCurrentUser(user);
                saveUsers();
                toast(getTranslation('welcome_back') + ', ' + user.fullname + '!', 'success');
                window.location.href = 'dashboard.html';
            });
        }

        // ---- Register form ----
        const registerForm = document.getElementById('registerForm');
        if (registerForm) {
            registerForm.addEventListener('submit', function(e) {
                e.preventDefault();
                const fullname = document.getElementById('regFullname').value.trim();
                const username = document.getElementById('regUsername').value.trim();
                const email = document.getElementById('regEmail').value.trim();
                const password = document.getElementById('regPassword').value;
                const confirm = document.getElementById('regConfirm').value;
                const lang = document.getElementById('regLang').value;

                if (password !== confirm) { toast(getTranslation('passwords_dont_match') || 'Passwords do not match.',
                        'error'); return; }
                if (users.some(u => u.username === username)) { toast(getTranslation('username_taken') ||
                        'Username already taken.', 'error'); return; }
                if (users.some(u => u.email === email)) { toast(getTranslation('email_registered') ||
                        'Email already registered.', 'error'); return; }

                const newUser = {
                    id: generateId(),
                    username,
                    password,
                    email,
                    fullname,
                    role: 'user',
                    lang,
                    created: Date.now()
                };
                users.push(newUser);
                saveUsers();
                toast(getTranslation('account_created') || 'Account created! Please sign in.', 'success');
                window.location.href = 'login.html';
            });
        }

        // ---- Logout ----
        document.getElementById('logoutNavBtn')?.addEventListener('click', function(e) {
            e.preventDefault();
            setCurrentUser(null);
            toast(getTranslation('logged_out') || 'Logged out.', 'info');
            window.location.href = 'index.html';
        });

        // ---- Profile: Change password ----
        document.getElementById('profileChangePwdBtn')?.addEventListener('click', function() {
            if (!currentUser) { toast(getTranslation('not_logged_in') || 'Not logged in.', 'error'); return; }
            const curr = document.getElementById('profileCurrPwd').value;
            const newp = document.getElementById('profileNewPwd').value;
            const confirm = document.getElementById('profileConfirmPwd').value;
            if (curr !== currentUser.password) { toast(getTranslation('wrong_curr_pwd') ||
                    'Current password is wrong.', 'error'); return; }
            if (newp.length < 6) { toast(getTranslation('pwd_min_length') ||
                    'New password must be at least 6 characters.', 'error'); return; }
            if (newp !== confirm) { toast(getTranslation('passwords_dont_match') || 'New passwords do not match.',
                    'error'); return; }
            const user = users.find(u => u.id === currentUser.id);
            if (user) {
                user.password = newp;
                saveUsers();
                setCurrentUser(user);
                toast(getTranslation('password_updated') || 'Password updated successfully.', 'success');
                document.getElementById('profileCurrPwd').value = '';
                document.getElementById('profileNewPwd').value = '';
                document.getElementById('profileConfirmPwd').value = '';
            }
        });
  // ---- Profile: Language ----
        document.getElementById('profileLangBtn')?.addEventListener('click', function() {
            const lang = document.getElementById('profileLang').value;
            if (currentUser) {
                const user = users.find(u => u.id === currentUser.id);
                if (user) {
                    user.lang = lang;
                    saveUsers();
                    setCurrentUser(user);
                }
            } else {
                localStorage.setItem('em_lang', lang);
                currentLang = lang;
            }
            toast(getTranslation('language_updated') || 'Language updated to ' + lang, 'success');
            location.reload();
        });

        // ---- Belief tabs (dashboard) ----
        document.querySelectorAll('.belief-tabs button').forEach(btn => {
            btn.addEventListener('click', function() {
                const belief = this.dataset.belief;
                document.querySelectorAll('.belief-tabs button').forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                const container = this.closest('.dash-panel') ? 'beliefContent' : 'beliefContentStandalone';
                renderBeliefVerse(belief, container);
            });
        });

        // ---- Belief AI generation ----
        function setupBeliefGen(promptId, resultId, btnId, randomBtnId, containerId) {
            document.getElementById(btnId)?.addEventListener('click', function() {
                const prompt = document.getElementById(promptId).value.trim() || 'hope';
                const belief = document.querySelector('.belief-tabs .active')?.dataset.belief || 'bible';
                const verses = {
                    bible: ['For God so loved the world...', 'The Lord is my shepherd...',
                        'Faith is the substance...'
                    ],
                    quran: ['So verily, with hardship, there is ease.', 'And whoever puts their trust in Allah...',
                        'Peace be upon you...'
                    ],
                    hindu: ['The soul is neither born...', 'You have the right to perform...',
                        'The mind is restless...'
                    ],
                    buddhism: ['The mind is everything.', 'Peace comes from within.',
                        'Thousands of candles can be lit...'
                    ],
                    other: ['In the end, only three things matter...', 'The universe is full of magical things...',
                        'What you seek is seeking you.'
                    ]
                };
                const list = verses[belief] || verses.bible;
                const gen = `AI generated for "${prompt}": ${list[Math.floor(Math.random() * list.length)]}`;
                document.getElementById(resultId).textContent = gen;
                toast(getTranslation('verse_generated') || 'Verse generated!', 'success');
            });

            document.getElementById(randomBtnId)?.addEventListener('click', function() {
                const belief = document.querySelector('.belief-tabs .active')?.dataset.belief || 'bible';
                renderBeliefVerse(belief, containerId);
                toast(getTranslation('random_verse') || 'Random verse shown.', 'info');
            });
        }
        setupBeliefGen('beliefPrompt', 'beliefGenResult', 'genBeliefBtn', 'randomBeliefBtn', 'beliefContent');
        setupBeliefGen('beliefPromptStandalone', 'beliefGenResultStandalone', 'genBeliefBtnStandalone',
            'randomBeliefBtnStandalone', 'beliefContentStandalone');

        // ---- AI Chat ----
        function setupChat(inputId, sendBtnId, messagesId) {
            const input = document.getElementById(inputId);
            const sendBtn = document.getElementById(sendBtnId);
            const messages = document.getElementById(messagesId);

            function addMessage(text, sender) {
                const div = document.createElement('div');
                div.className = `chat-msg ${sender}`;
                div.textContent = text;
                messages.appendChild(div);
                messages.scrollTop = messages.scrollHeight;
            }

            function handleSend() {
                const text = input.value.trim();
                if (!text) return;
                addMessage(text, 'user');
                input.value = '';
                setTimeout(() => {
                    const responses = [
                        'That\'s a great question! Let me think...',
                        'Based on my research, I would suggest...',
                        'Interesting! Here’s what I know about that.',
                        'I can help with that. Please provide more details.',
                        'That topic is fascinating. Let me share some insights.'
                    ];
                    const reply = responses[Math.floor(Math.random() * responses.length)] +
                        ' (AI sim) – also, check the resources section.';
                    addMessage(reply, 'ai');
                }, 500);
            }

            sendBtn?.addEventListener('click', handleSend);
            input?.addEventListener('keypress', function(e) { if (e.key === 'Enter') handleSend(); });
        }
        setupChat('chatInput', 'chatSendBtn', 'chatMessages');
        setupChat('chatInputStandalone', 'chatSendBtnStandalone', 'chatMessagesStandalone');

        // ---- Admin upload ----
        function setupUpload(uploadBtnId, categoryId, titleId, descId, urlId) {
            document.getElementById(uploadBtnId)?.addEventListener('click', function() {
                if (!currentUser || currentUser.role !== 'admin') {
                    toast(getTranslation('admin_only') || 'Only admin can upload.', 'error');
                    return;
                }
                const category = document.getElementById(categoryId).value;
                const title = document.getElementById(titleId).value.trim();
                const desc = document.getElementById(descId).value.trim();
                const url = document.getElementById(urlId).value.trim();
                if (!title || !url) { toast(getTranslation('title_url_required') || 'Title and URL are required.',
                        'error'); return; }
                const newRes = {
                    id: generateId(),
                    category,
                    title,
                    desc: desc || '',
                    url,
                    uploadedBy: currentUser.username,
                    uploadedAt: Date.now()
                };
                resources.push(newRes);
                saveResources();
                toast(getTranslation('resource_uploaded') || 'Resource uploaded successfully!', 'success');
                document.getElementById(titleId).value = '';
                document.getElementById(descId).value = '';
                document.getElementById(urlId).value = '';
                renderMediaGrid('all');
                updateUI();
            });
        }
        setupUpload('uploadResourceBtn', 'uploadCategory', 'uploadTitle', 'uploadDesc', 'uploadUrl');
        setupUpload('uploadResourceAdminBtn', 'uploadCategoryAdmin', 'uploadTitleAdmin', 'uploadDescAdmin',
            'uploadUrlAdmin');

        // ---- Dashboard tabs ----
        document.querySelectorAll('.dash-tabs button').forEach(btn => {
            btn.addEventListener('click', function() {
                document.querySelectorAll('.dash-tabs button').forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                const tab = this.dataset.tab;
                document.querySelectorAll('.dash-panel').forEach(p => p.classList.remove('active'));
                const panelMap = {
                    media: 'tabMedia',
                    beliefs: 'tabBeliefs',
                    ai: 'tabAI',
                    profile: 'tabProfile',
                    'admin-upload': 'tabAdminUpload'
                };
                const panel = document.getElementById(panelMap[tab]);
                if (panel) panel.classList.add('active');
                if (tab === 'media') renderMediaGrid('all');
                if (tab === 'beliefs') renderBeliefVerse('bible', 'beliefContent');
            });
        });

        // ---- Media filter buttons ----
        document.getElementById('mediaFilterAll')?.addEventListener('click', function() { renderMediaGrid('all'); });
        document.getElementById('mediaFilterPhotos')?.addEventListener('click', function() { renderMediaGrid(
            'photo'); });
        document.getElementById('mediaFilterVideos')?.addEventListener('click', function() { renderMediaGrid(
            'video'); });
        document.getElementById('mediaFilterDocs')?.addEventListener('click', function() { renderMediaGrid(
            'document'); });

        // ---- Forgot password ----
        document.getElementById('forgotPwdLink')?.addEventListener('click', function(e) {
            e.preventDefault();
            toast(getTranslation('contact_admin_reset') || 'Please contact admin to reset your password.', 'info');
        });

        // ---- Initial UI update ----
        updateUI();

        // If on dashboard and not logged in, redirect to login
        if (window.location.pathname.includes('dashboard.html') && !currentUser) {
            window.location.href = 'login.html';
        }
        if (window.location.pathname.includes('admin.html') && (!currentUser || currentUser.role !== 'admin')) {
            window.location.href = 'login.html';
        }

        // ---- Handle page visibility ----
        const page = window.location.pathname.split('/').pop().replace('.html', '');
        if (page === 'dashboard' && !currentUser) window.location.href = 'login.html';
        if (page === 'admin' && (!currentUser || currentUser.role !== 'admin')) window.location.href = 'login.html';
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
