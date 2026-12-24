package br.com.lunarneko.ficha;

import android.content.ContentResolver;
import android.content.ContentValues;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.OutputStream;

/** Salva a ficha direto na galeria (Fotos > Ficha Lunar) ou em Downloads > Ficha Lunar. Sem permissão no Android 10+. */
@CapacitorPlugin(name = "Galeria")
public class GaleriaPlugin extends Plugin {
    @PluginMethod
    public void salvar(PluginCall call) {
        if (Build.VERSION.SDK_INT < 29) { call.reject("android-antigo"); return; }
        String nome = call.getString("nome", "ficha.png");
        String mime = call.getString("mime", "image/png");
        String dados = call.getString("dados");
        if (dados == null) { call.reject("sem-dados"); return; }
        boolean imagem = mime.startsWith("image/");
        ContentResolver cr = getContext().getContentResolver();
        ContentValues v = new ContentValues();
        v.put(MediaStore.MediaColumns.DISPLAY_NAME, nome);
        v.put(MediaStore.MediaColumns.MIME_TYPE, mime);
        v.put(MediaStore.MediaColumns.RELATIVE_PATH, (imagem ? Environment.DIRECTORY_PICTURES : Environment.DIRECTORY_DOWNLOADS) + "/Ficha Lunar");
        v.put(MediaStore.MediaColumns.IS_PENDING, 1);
        Uri colecao = imagem ? MediaStore.Images.Media.getContentUri(MediaStore.VOLUME_EXTERNAL_PRIMARY)
                             : MediaStore.Downloads.getContentUri(MediaStore.VOLUME_EXTERNAL_PRIMARY);
        Uri uri = null;
        try {
            uri = cr.insert(colecao, v);
            if (uri == null) throw new Exception("insert");
            try (OutputStream out = cr.openOutputStream(uri)) { out.write(Base64.decode(dados, Base64.DEFAULT)); }
            ContentValues fim = new ContentValues();
            fim.put(MediaStore.MediaColumns.IS_PENDING, 0);
            cr.update(uri, fim, null, null);
            JSObject r = new JSObject(); r.put("uri", uri.toString()); r.put("imagem", imagem);
            call.resolve(r);
        } catch (Exception e) {
            if (uri != null) cr.delete(uri, null, null);
            call.reject("falhou: " + e.getMessage());
        }
    }
}
