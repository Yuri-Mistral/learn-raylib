(function () {
  "use strict";

  var C_KEYWORDS = {
    "int": 1, "float": 1, "double": 1, "char": 1, "void": 1, "bool": 1,
    "const": 1, "static": 1, "struct": 1, "enum": 1, "typedef": 1,
    "union": 1, "return": 1, "if": 1, "else": 1, "for": 1, "while": 1,
    "do": 1, "switch": 1, "case": 1, "default": 1, "break": 1,
    "continue": 1, "sizeof": 1, "unsigned": 1, "signed": 1, "long": 1,
    "short": 1, "extern": 1, "volatile": 1
  };

  var RAYLIB_WORDS = {
    "InitWindow": 1, "CloseWindow": 1, "WindowShouldClose": 1,
    "BeginDrawing": 1, "EndDrawing": 1, "ClearBackground": 1,
    "SetTargetFPS": 1, "GetFPS": 1, "GetFrameTime": 1, "GetTime": 1,
    "GetScreenWidth": 1, "GetScreenHeight": 1,
    "DrawText": 1, "DrawTextEx": 1, "MeasureText": 1, "TextFormat": 1, "TextLength": 1,
    "DrawRectangle": 1, "DrawRectangleRec": 1, "DrawRectangleLines": 1,
    "DrawRectangleLinesEx": 1, "DrawCircle": 1, "DrawCircleV": 1,
    "DrawCircleLines": 1, "DrawLine": 1, "DrawLineEx": 1, "DrawTriangle": 1,
    "DrawPixel": 1, "DrawRing": 1,
    "LoadFont": 1, "UnloadFont": 1, "GetFontDefault": 1, "IsFontValid": 1,
    "IsKeyPressed": 1, "IsKeyDown": 1, "IsKeyReleased": 1, "IsKeyPressedRepeat": 1,
    "GetKeyPressed": 1, "SetExitKey": 1,
    "GetMousePosition": 1, "GetMouseX": 1, "GetMouseY": 1,
    "IsMouseButtonPressed": 1, "IsMouseButtonDown": 1, "IsMouseButtonReleased": 1,
    "ShowCursor": 1, "HideCursor": 1,
    "LoadTexture": 1, "UnloadTexture": 1, "IsTextureValid": 1,
    "DrawTexture": 1, "DrawTextureV": 1, "DrawTextureEx": 1, "DrawTexturePro": 1,
    "SetTextureFilter": 1, "GenImageColor": 1,
    "InitAudioDevice": 1, "CloseAudioDevice": 1, "IsAudioDeviceReady": 1,
    "LoadSound": 1, "UnloadSound": 1, "PlaySound": 1, "StopSound": 1, "PauseSound": 1, "ResumeSound": 1,
    "LoadMusicStream": 1, "UnloadMusicStream": 1, "PlayMusicStream": 1,
    "StopMusicStream": 1, "PauseMusicStream": 1, "ResumeMusicStream": 1,
    "UpdateMusicStream": 1, "IsMusicStreamPlaying": 1, "IsMusicStreamValid": 1,
    "SetMusicVolume": 1, "GetMusicTimePlayed": 1, "GetMusicTimeLength": 1, "SeekMusicStream": 1,
    "CheckCollisionRecs": 1, "CheckCollisionPointRec": 1, "CheckCollisionCircleRec": 1,
    "CheckCollisionPointCircle": 1,
    "GetRandomValue": 1, "SetRandomSeed": 1,
    "Fade": 1, "ColorAlpha": 1, "TraceLog": 1,
    "Vector2": 1, "Vector3": 1, "Rectangle": 1, "Color": 1,
    "Texture2D": 1, "Texture": 1, "Font": 1, "Sound": 1, "Music": 1, "Image": 1,
    "LOG_ERROR": 1, "LOG_WARNING": 1, "LOG_INFO": 1,
    "TEXTURE_FILTER_BILINEAR": 1, "TEXTURE_FILTER_POINT": 1
  };

  var PATTERN = new RegExp(
    "(\\/\\/[^\\n]*)" +              // 1 line comment
    "|(\\/\\*[\\s\\S]*?\\*\\/)" +    // 2 block comment
    '|("(?:[^"\\\\\\n]|\\\\.)*")' +  // 3 string
    "|('[^'\\n]*')" +                 // 4 char literal
    "|(#[ \\t]*[A-Za-z_]+)" +         // 5 preprocessor directive
    "|(\\b\\d+(?:\\.\\d+)?f?\\b)" +  // 6 number
    "|([A-Za-z_]\\w*)",               // 7 word
    "g"
  );

  function classify(word) {
    if (C_KEYWORDS[word]) return "tok-kw";
    if (RAYLIB_WORDS[word]) return "tok-fn";
    if (/^(KEY_|MOUSE_BUTTON|MOUSE_|TEXTURE_FILTER|LOG_)/.test(word)) return "tok-const";
    if (/^[A-Z][A-Z0-9_]*$/.test(word)) return "tok-const";
    if (/^[A-Z]/.test(word)) return "tok-ty";
    return null;
  }

  function highlight(src) {
    return src.replace(PATTERN, function (m, line, block, str, chr, pre, num, word) {
      if (line || block) return '<span class="tok-com">' + m + "</span>";
      if (str || chr) return '<span class="tok-str">' + m + "</span>";
      if (pre) return '<span class="tok-pre">' + m + "</span>";
      if (num) return '<span class="tok-num">' + m + "</span>";
      var cls = classify(word);
      return cls ? '<span class="' + cls + '">' + m + "</span>" : m;
    });
  }

  function init() {
    document.querySelectorAll("pre.code code").forEach(function (el) {
      el.innerHTML = highlight(el.textContent);
    });

    document.querySelectorAll("pre.code").forEach(function (pre) {
      var btn = document.createElement("button");
      btn.className = "copy-btn";
      btn.type = "button";
      btn.textContent = "Copy";
      btn.addEventListener("click", function () {
        var text = pre.querySelector("code").textContent;
        var done = function () {
          btn.textContent = "Copied!";
          setTimeout(function () { btn.textContent = "Copy"; }, 1500);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, done);
        } else {
          var ta = document.createElement("textarea");
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand("copy"); } catch (e) {}
          document.body.removeChild(ta);
          done();
        }
      });
      pre.appendChild(btn);
    });

    var path = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".sidebar a").forEach(function (a) {
      if (a.getAttribute("href") === path) a.classList.add("active");
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
