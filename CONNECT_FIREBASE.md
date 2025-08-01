
# دليل ربط المشروع بـ Firebase

اتبع هذه الخطوات بالتفصيل لربط هذا المشروع بحساب Firebase حقيقي خاص بك وتفعيله بالكامل.

## الخطوة 1: إنشاء مشروع Firebase

1.  اذهب إلى [لوحة تحكم Firebase](https://console.firebase.google.com/).
2.  انقر على **"إضافة مشروع"** (Add project).
3.  أدخل اسمًا لمشروعك (مثلاً: `almaherun-app`) ثم انقر على "متابعة".
4.  يمكنك تفعيل Google Analytics إذا أردت، ثم انقر على "إنشاء مشروع".
5.  انتظر حتى يتم إنشاء المشروع.

## الخطوة 2: إنشاء تطبيق ويب داخل مشروع Firebase

1.  من داخل لوحة تحكم مشروعك، انقر على أيقونة الويب (`</>`) لبدء إعداد تطبيق ويب.
2.  أدخل اسمًا للتطبيق (مثلاً: `almaherun-web-app`).
3.  لا تقم بتحديد خيار "Firebase Hosting" الآن.
4.  انقر على **"تسجيل التطبيق"** (Register app).
5.  ستظهر لك شفرة تهيئة Firebase (firebaseConfig). **انسخ هذه البيانات** ستحتاجها في الخطوة التالية.

## الخطوة 3: إعداد متغيرات البيئة في المشروع

1.  في جذر المشروع، قم بإنشاء ملف جديد باسم `.env.local`.
2.  قم بنسخ محتوى ملف `.env.local.example` والصقه في ملف `.env.local` الجديد.
3.  الآن، قم بملء قيم `firebaseConfig` التي نسختها في الخطوة السابقة في ملف `.env.local`. يجب أن يبدو الملف هكذا:

    ```env
    NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSy...
    NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
    NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
    NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
    NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=1234567890
    NEXT_PUBLIC_FIREBASE_APP_ID=1:1234567890:web:abc123def456
    ```

## الخطوة 4: تفعيل خدمات Firebase

من لوحة تحكم Firebase، قم بتفعيل الخدمات التالية:

1.  **Authentication (المصادقة):**
    *   اذهب إلى قسم `Authentication` من القائمة الجانبية.
    *   انقر على **"البدء"** (Get started).
    *   من علامة التبويب `Sign-in method`، اختر **"البريد الإلكتر الإلكتروني/كلمة المرور"** (Email/Password) وقم بتفعيلها.

2.  **Firestore Database (قاعدة البيانات):**
    *   اذهب إلى قسم `Firestore Database`.
    *   انقر على **"إنشاء قاعدة بيانات"** (Create database).
    *   اختر **"البدء في وضع الإنتاج"** (Start in production mode) ثم انقر "التالي".
    *   اختر موقعًا جغرافيًا لقاعدة البيانات (عادة ما يكون الأقرب لمستخدميك).
    *   انقر **"تفعيل"** (Enable).
    *   **هام:** اذهب إلى علامة التبويب **"القواعد"** (Rules) واستبدل المحتوى بالقواعد التالية للسماح بالقراءة والكتابة للمستخدمين المسجلين فقط (هذه قاعدة بداية جيدة، يمكنك تخصيصها لاحقًا):
        ```
        rules_version = '2';
        service cloud.firestore {
          match /databases/{database}/documents {
            match /{document=**} {
              allow read, write: if request.auth != null;
            }
          }
        }
        ```
    *   انقر على **"نشر"** (Publish).

3.  **Storage (التخزين):**
    *   اذهب إلى قسم `Storage`.
    *   انقر على **"البدء"** (Get started).
    *   اتبع نفس الخطوات لإنشاء مساحة تخزين في وضع الإنتاج.
    *   **هام:** اذهب إلى علامة التبويب **"القواعد"** (Rules) واستبدل المحتوى بالقواعد التالية للسماح برفع الملفات للمستخدمين المسجلين فقط:
        ```
        rules_version = '2';
        service firebase.storage {
          match /b/{bucket}/o {
            match /{allPaths=**} {
              allow read, write: if request.auth != null;
            }
          }
        }
        ```
    *   انقر على **"نشر"** (Publish).

## الخطوة 5: إنشاء حساب المشرف (Admin)

1.  اذهب إلى قسم `Authentication` في لوحة تحكم Firebase.
2.  انقر على **"إضافة مستخدم"** (Add user).
3.  أدخل بريدًا إلكترونيًا وكلمة مرور للمشرف. هذا الحساب ستستخدمه لتسجيل الدخول لأول مرة.
4.  انقر **"إضافة مستخدم"**.
5.  انسخ **User UID** الخاص بالمستخدم الجديد.
6.  اذهب إلى قسم `Firestore Database`.
7.  أنشئ مجموعة (collection) جديدة باسم `users`.
8.  أنشئ مستندًا (document) جديدًا، واختر **"معرف تلقائي"** (Auto-ID) أو الصق الـ UID الذي نسخته كمعرف للمستند.
9.  أضف الحقول التالية للمستند:
    *   `name` (String): "الأدمن الرئيسي"
    *   `email` (String): (البريد الإلكتروني الذي أدخلته)
    *   `phone` (String): "01000000000"
    *   `type` (String): "admin"
    *   `status` (String): "active"
    *   `createdAt` (Timestamp): (اختر التاريخ الحالي)
    *   `avatarUrl` (String): (يمكنك تركها فارغة أو وضع رابط صورة)

## الخطوة 6: تثبيت الاعتماديات وتشغيل المشروع

1.  افتح الطرفية (terminal) في مجلد المشروع.
2.  شغل الأمر التالي لتثبيت جميع الحزم:
    ```bash
    npm install
    ```
3.  شغل الأمر التالي لتشغيل خادم التطوير:
    ```bash
    npm run dev
    ```

**تهانينا!** 🎉 الآن مشروعك متصل بالكامل بخدمات Firebase الحقيقية. يمكنك البدء في استخدامه.
