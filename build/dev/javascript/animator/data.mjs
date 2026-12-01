import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import {
  storageGet as storage_get,
  storageSet as storage_set,
  promptDrawingName as prompt_drawing_name,
} from "./data_ffi.mjs";
import * as $examples from "./examples.mjs";
import {
  Ok,
  Error,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
} from "./gleam.mjs";

export { prompt_drawing_name, storage_get, storage_set };

export class Library extends $CustomType {
  constructor(current, drawings) {
    super();
    this.current = current;
    this.drawings = drawings;
  }
}
export const Library$Library = (current, drawings) =>
  new Library(current, drawings);
export const Library$isLibrary = (value) => value instanceof Library;
export const Library$Library$current = (value) => value.current;
export const Library$Library$0 = (value) => value.current;
export const Library$Library$drawings = (value) => value.drawings;
export const Library$Library$1 = (value) => value.drawings;

const storage_key = "animator-library";

export function default_library() {
  let _block;
  let $ = $examples.all;
  if ($ instanceof $Empty) {
    _block = "";
  } else {
    let name = $.head[0];
    _block = name;
  }
  let current = _block;
  return new Library(current, $examples.all);
}

function pairs(lines) {
  if (lines instanceof $Empty) {
    return new Ok($List$Empty$const);
  } else {
    let $ = lines.tail;
    if ($ instanceof $Empty) {
      return new Error(undefined);
    } else {
      let name = lines.head;
      let source = $.head;
      let rest = $.tail;
      return $result.map(
        pairs(rest),
        (ps) => { return listPrepend([name, source], ps); },
      );
    }
  }
}

function unescape(s) {
  let _pipe = s;
  let _pipe$1 = $string.split(_pipe, "\\\\");
  let _pipe$2 = $list.map(
    _pipe$1,
    (piece) => {
      let _pipe$2 = piece;
      let _pipe$3 = $string.replace(_pipe$2, "\\n", "\n");
      return $string.replace(_pipe$3, "\\r", "\r");
    },
  );
  return $string.join(_pipe$2, "\\");
}

function decode(text) {
  let $ = $list.map($string.split(text, "\n"), unescape);
  if ($ instanceof $Empty) {
    return new Error(undefined);
  } else {
    let current = $.head;
    let rest = $.tail;
    return $result.try$(
      pairs(rest),
      (drawings) => {
        if (drawings instanceof $Empty) {
          return new Error(undefined);
        } else {
          let first = drawings.head[0];
          let $1 = $list.key_find(drawings, current);
          if ($1 instanceof Ok) {
            return new Ok(new Library(current, drawings));
          } else {
            return new Ok(new Library(first, drawings));
          }
        }
      },
    );
  }
}

export function load() {
  let $ = storage_get(storage_key);
  if ($ instanceof Ok) {
    let text = $[0];
    return $result.unwrap(decode(text), default_library());
  } else {
    return default_library();
  }
}

function escape(s) {
  let _pipe = s;
  let _pipe$1 = $string.replace(_pipe, "\\", "\\\\");
  let _pipe$2 = $string.replace(_pipe$1, "\n", "\\n");
  return $string.replace(_pipe$2, "\r", "\\r");
}

function encode(library) {
  let _pipe = listPrepend(
    library.current,
    $list.flat_map(
      library.drawings,
      (d) => { return listPrepend(d[0], listPrepend(d[1], $List$Empty$const)); },
    ),
  );
  let _pipe$1 = $list.map(_pipe, escape);
  return $string.join(_pipe$1, "\n");
}

export function save(library) {
  return storage_set(storage_key, encode(library));
}

export function source_of(library, name) {
  return $result.unwrap($list.key_find(library.drawings, name), "");
}

export function current_source(library) {
  return source_of(library, library.current);
}

export function update_current(library, source) {
  return new Library(
    library.current,
    $list.key_set(library.drawings, library.current, source),
  );
}

export function select(library, name) {
  return new Library(name, library.drawings);
}

export function add(library, name, source) {
  let $ = $list.key_find(library.drawings, name);
  if ($ instanceof Ok) {
    return new Library(name, library.drawings);
  } else {
    return new Library(
      name,
      $list.append(
        library.drawings,
        listPrepend([name, source], $List$Empty$const),
      ),
    );
  }
}
