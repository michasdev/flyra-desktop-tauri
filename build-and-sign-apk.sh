# === CONFIGURAÇÕES ===
KEYSTORE="meu-keystore.jks"
ALIAS="${ANDROID_KEY_ALIAS:?Defina a variável de ambiente ANDROID_KEY_ALIAS}"
KEYSTORE_PASS="${ANDROID_KEYSTORE_PASSWORD:?Defina a variável de ambiente ANDROID_KEYSTORE_PASSWORD}"
DNAME="CN=Dev, OU=Mobile, O=MinhaEmpresa, L=Cidade, ST=Estado, C=BR"

# Caminhos dos APKs
APK_UNSIGNED="src-tauri/gen/android/app/build/outputs/apk/universal/release/app-universal-release-unsigned.apk"
APK_SIGNED="src-tauri/gen/android/app/build/outputs/apk/universal/release/app-universal-release-signed.apk"

# === PASSO 1: BUILD COM TAURI ===
echo "🚀 Construindo APK com Tauri..."
npm run tauri android build 
if [ $? -ne 0 ]; then
  echo "❌ Erro ao construir com Tauri."
  exit 1
fi

# === VERIFICA SE O APK FOI GERADO ===
if [ ! -f "$APK_UNSIGNED" ]; then
  echo "❌ APK não encontrado: $APK_UNSIGNED"
  exit 1
fi

# === CRIA O KEYSTORE SE NÃO EXISTIR ===
if [ ! -f "$KEYSTORE" ]; then
  echo "🔐 Criando keystore..."
  keytool -genkey -v \
    -keystore "$KEYSTORE" \
    -alias "$ALIAS" \
    -keyalg RSA \
    -keysize 2048 \
    -validity 10000 \
    -storepass "$KEYSTORE_PASS" \
    -keypass "$KEYSTORE_PASS" \
    -dname "$DNAME"
else
  echo "✅ Keystore já existe."
fi

# === ASSINAR O APK ===
echo "✍️ Assinando APK..."
apksigner sign \
  --ks "$KEYSTORE" \
  --ks-key-alias "$ALIAS" \
  --ks-pass pass:"$KEYSTORE_PASS" \
  --key-pass pass:"$KEYSTORE_PASS" \
  --out "$APK_SIGNED" \
  "$APK_UNSIGNED"

# === VERIFICAR ASSINATURA ===
echo "🔍 Verificando assinatura..."
apksigner verify "$APK_SIGNED"
if [ $? -ne 0 ]; then
  echo "❌ APK não assinado corretamente."
  exit 1
fi

# === INSTALAR NO ANDROID (Opcional) ===
read -p "👉 Deseja instalar o APK no dispositivo conectado? (s/n): " INSTALAR
INSTALAR=$(echo "$INSTALAR" | tr '[:upper:]' '[:lower:]')

if [ "$INSTALAR" = "s" ] || [ "$INSTALAR" = "y" ]; then
  echo "📱 Instalando APK no dispositivo via ADB..."
  adb install -r "$APK_SIGNED"
  if [ $? -eq 0 ]; then
    echo "✅ APK instalado com sucesso!"
  else
    echo "❌ Falha na instalação via ADB."
  fi
else
  echo "⏭️ Instalação pulada."
fi
