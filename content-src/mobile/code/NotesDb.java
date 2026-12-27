package ma.emsi.notes;

import android.content.ContentValues;
import android.content.Context;
import android.database.Cursor;
import android.database.sqlite.SQLiteDatabase;
import android.database.sqlite.SQLiteOpenHelper;
import java.util.ArrayList;
import java.util.List;

public class NotesDb extends SQLiteOpenHelper {
    public NotesDb(Context c) { super(c, "notes.db", null, 1); }   // 1 = version du schéma

    @Override public void onCreate(SQLiteDatabase db) {
        db.execSQL("CREATE TABLE note(id INTEGER PRIMARY KEY AUTOINCREMENT, texte TEXT NOT NULL)");
    }
    @Override public void onUpgrade(SQLiteDatabase db, int ancienne, int nouvelle) {
        // if (ancienne < 2) db.execSQL("ALTER TABLE note ADD COLUMN date TEXT");
    }

    public long ajouter(String texte) {
        ContentValues v = new ContentValues();
        v.put("texte", texte);
        return getWritableDatabase().insert("note", null, v);      // id, ou -1 si erreur
    }
    public List<String> toutes() {
        List<String> l = new ArrayList<>();
        try (Cursor c = getReadableDatabase().rawQuery("SELECT texte FROM note ORDER BY id DESC", null)) {
            while (c.moveToNext()) l.add(c.getString(0));
        }
        return l;
    }
    public int supprimer(long id) {
        return getWritableDatabase().delete("note", "id = ?", new String[] {String.valueOf(id)});
    }
}
