import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import {
  setDrawing as set_drawing,
  setSpeed as set_speed,
  resetClock as reset_clock,
} from "./canvas.mjs";
import {
  Ok,
  toList,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
  divideFloat,
  isEqual,
} from "./gleam.mjs";
import * as $shape from "./shape.mjs";
import { Glow, Line, Point, Text } from "./shape.mjs";

export { reset_clock, set_drawing, set_speed };

const FILEPATH = "src/render.gleam";

export class RenderPath extends $CustomType {
  constructor(points, thickness, color, start, end, glow) {
    super();
    this.points = points;
    this.thickness = thickness;
    this.color = color;
    this.start = start;
    this.end = end;
    this.glow = glow;
  }
}
export const RenderPath$RenderPath = (points, thickness, color, start, end, glow) =>
  new RenderPath(points, thickness, color, start, end, glow);
export const RenderPath$isRenderPath = (value) => value instanceof RenderPath;
export const RenderPath$RenderPath$points = (value) => value.points;
export const RenderPath$RenderPath$0 = (value) => value.points;
export const RenderPath$RenderPath$thickness = (value) => value.thickness;
export const RenderPath$RenderPath$1 = (value) => value.thickness;
export const RenderPath$RenderPath$color = (value) => value.color;
export const RenderPath$RenderPath$2 = (value) => value.color;
export const RenderPath$RenderPath$start = (value) => value.start;
export const RenderPath$RenderPath$3 = (value) => value.start;
export const RenderPath$RenderPath$end = (value) => value.end;
export const RenderPath$RenderPath$4 = (value) => value.end;
export const RenderPath$RenderPath$glow = (value) => value.glow;
export const RenderPath$RenderPath$5 = (value) => value.glow;

const dot = 0.15;

const letter_o = /* @__PURE__ */ listPrepend(
  /* @__PURE__ */ listPrepend(
    [1, 0],
    listPrepend(
      [3, 0],
      listPrepend(
        [4, 1],
        listPrepend(
          [4, 5],
          listPrepend(
            [3, 6],
            listPrepend(
              [1, 6],
              listPrepend(
                [0, 5],
                listPrepend([0, 1], listPrepend([1, 0], $List$Empty$const)),
              ),
            ),
          ),
        ),
      ),
    ),
  ),
  $List$Empty$const,
);

const letter_p = /* @__PURE__ */ listPrepend(
  /* @__PURE__ */ listPrepend(
    [0, 6],
    listPrepend(
      [0, 0],
      listPrepend(
        [3, 0],
        listPrepend(
          [4, 1],
          listPrepend(
            [4, 2],
            listPrepend([3, 3], listPrepend([0, 3], $List$Empty$const)),
          ),
        ),
      ),
    ),
  ),
  $List$Empty$const,
);

const line_height = 9.0;

const advance = 6.0;

const grid_height = 6.0;

function polyline_length(points) {
  if (points instanceof $Empty) {
    return 0.0;
  } else {
    let $ = points.tail;
    if ($ instanceof $Empty) {
      return 0.0;
    } else {
      let a = points.head;
      let b = $.head;
      let rest = $.tail;
      let dx = b.x - a.x;
      let dy = b.y - a.y;
      let $1 = $float.square_root((dx * dx) + (dy * dy));
      let d;
      if ($1 instanceof Ok) {
        d = $1[0];
      } else {
        throw makeError(
          "let_assert",
          FILEPATH,
          "render",
          102,
          "polyline_length",
          "Pattern match failed, no pattern matched the value.",
          {
            value: $1,
            start: 3750,
            end: 3808,
            pattern_start: 3761,
            pattern_end: 3766
          }
        )
      }
      return d + polyline_length(listPrepend(b, rest));
    }
  }
}

/**
 * The strokes of one (uppercase) character. Unknown characters and spaces have
 * none.
 * 
 * @ignore
 */
function glyph(c) {
  if (c === "A") {
    return listPrepend(
      listPrepend(
        [0, 6],
        listPrepend(
          [0, 2],
          listPrepend(
            [2, 0],
            listPrepend([4, 2], listPrepend([4, 6], $List$Empty$const)),
          ),
        ),
      ),
      listPrepend(
        listPrepend([0, 3], listPrepend([4, 3], $List$Empty$const)),
        $List$Empty$const,
      ),
    );
  } else if (c === "B") {
    return listPrepend(
      listPrepend(
        [0, 6],
        listPrepend(
          [0, 0],
          listPrepend(
            [3, 0],
            listPrepend(
              [4, 1],
              listPrepend(
                [4, 2],
                listPrepend([3, 3], listPrepend([0, 3], $List$Empty$const)),
              ),
            ),
          ),
        ),
      ),
      listPrepend(
        listPrepend(
          [3, 3],
          listPrepend(
            [4, 4],
            listPrepend(
              [4, 5],
              listPrepend([3, 6], listPrepend([0, 6], $List$Empty$const)),
            ),
          ),
        ),
        $List$Empty$const,
      ),
    );
  } else if (c === "C") {
    return listPrepend(
      listPrepend(
        [4, 1],
        listPrepend(
          [3, 0],
          listPrepend(
            [1, 0],
            listPrepend(
              [0, 1],
              listPrepend(
                [0, 5],
                listPrepend(
                  [1, 6],
                  listPrepend([3, 6], listPrepend([4, 5], $List$Empty$const)),
                ),
              ),
            ),
          ),
        ),
      ),
      $List$Empty$const,
    );
  } else if (c === "D") {
    return listPrepend(
      listPrepend(
        [0, 0],
        listPrepend(
          [0, 6],
          listPrepend(
            [2, 6],
            listPrepend(
              [4, 4],
              listPrepend(
                [4, 2],
                listPrepend([2, 0], listPrepend([0, 0], $List$Empty$const)),
              ),
            ),
          ),
        ),
      ),
      $List$Empty$const,
    );
  } else if (c === "E") {
    return listPrepend(
      listPrepend(
        [4, 0],
        listPrepend(
          [0, 0],
          listPrepend([0, 6], listPrepend([4, 6], $List$Empty$const)),
        ),
      ),
      listPrepend(
        listPrepend([0, 3], listPrepend([3, 3], $List$Empty$const)),
        $List$Empty$const,
      ),
    );
  } else if (c === "F") {
    return listPrepend(
      listPrepend(
        [4, 0],
        listPrepend([0, 0], listPrepend([0, 6], $List$Empty$const)),
      ),
      listPrepend(
        listPrepend([0, 3], listPrepend([3, 3], $List$Empty$const)),
        $List$Empty$const,
      ),
    );
  } else if (c === "G") {
    return listPrepend(
      listPrepend(
        [4, 1],
        listPrepend(
          [3, 0],
          listPrepend(
            [1, 0],
            listPrepend(
              [0, 1],
              listPrepend(
                [0, 5],
                listPrepend(
                  [1, 6],
                  listPrepend(
                    [3, 6],
                    listPrepend(
                      [4, 5],
                      listPrepend(
                        [4, 3],
                        listPrepend([2, 3], $List$Empty$const),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
      $List$Empty$const,
    );
  } else if (c === "H") {
    return listPrepend(
      listPrepend([0, 0], listPrepend([0, 6], $List$Empty$const)),
      listPrepend(
        listPrepend([4, 0], listPrepend([4, 6], $List$Empty$const)),
        listPrepend(
          listPrepend([0, 3], listPrepend([4, 3], $List$Empty$const)),
          $List$Empty$const,
        ),
      ),
    );
  } else if (c === "I") {
    return listPrepend(
      listPrepend([1, 0], listPrepend([3, 0], $List$Empty$const)),
      listPrepend(
        listPrepend([2, 0], listPrepend([2, 6], $List$Empty$const)),
        listPrepend(
          listPrepend([1, 6], listPrepend([3, 6], $List$Empty$const)),
          $List$Empty$const,
        ),
      ),
    );
  } else if (c === "J") {
    return listPrepend(
      listPrepend(
        [4, 0],
        listPrepend(
          [4, 5],
          listPrepend(
            [3, 6],
            listPrepend([1, 6], listPrepend([0, 5], $List$Empty$const)),
          ),
        ),
      ),
      $List$Empty$const,
    );
  } else if (c === "K") {
    return listPrepend(
      listPrepend([0, 0], listPrepend([0, 6], $List$Empty$const)),
      listPrepend(
        listPrepend(
          [4, 0],
          listPrepend([0, 3], listPrepend([4, 6], $List$Empty$const)),
        ),
        $List$Empty$const,
      ),
    );
  } else if (c === "L") {
    return listPrepend(
      listPrepend(
        [0, 0],
        listPrepend([0, 6], listPrepend([4, 6], $List$Empty$const)),
      ),
      $List$Empty$const,
    );
  } else if (c === "M") {
    return listPrepend(
      listPrepend(
        [0, 6],
        listPrepend(
          [0, 0],
          listPrepend(
            [2, 3],
            listPrepend([4, 0], listPrepend([4, 6], $List$Empty$const)),
          ),
        ),
      ),
      $List$Empty$const,
    );
  } else if (c === "N") {
    return listPrepend(
      listPrepend(
        [0, 6],
        listPrepend(
          [0, 0],
          listPrepend([4, 6], listPrepend([4, 0], $List$Empty$const)),
        ),
      ),
      $List$Empty$const,
    );
  } else if (c === "O") {
    return letter_o;
  } else if (c === "P") {
    return letter_p;
  } else if (c === "Q") {
    return $list.append(
      letter_o,
      listPrepend(
        listPrepend([2, 4], listPrepend([4, 6], $List$Empty$const)),
        $List$Empty$const,
      ),
    );
  } else if (c === "R") {
    return $list.append(
      letter_p,
      listPrepend(
        listPrepend([2, 3], listPrepend([4, 6], $List$Empty$const)),
        $List$Empty$const,
      ),
    );
  } else if (c === "S") {
    return listPrepend(
      toList([
        [4, 1],
        [3, 0],
        [1, 0],
        [0, 1],
        [0, 2],
        [1, 3],
        [3, 3],
        [4, 4],
        [4, 5],
        [3, 6],
        [1, 6],
        [0, 5],
      ]),
      $List$Empty$const,
    );
  } else if (c === "T") {
    return listPrepend(
      listPrepend([0, 0], listPrepend([4, 0], $List$Empty$const)),
      listPrepend(
        listPrepend([2, 0], listPrepend([2, 6], $List$Empty$const)),
        $List$Empty$const,
      ),
    );
  } else if (c === "U") {
    return listPrepend(
      listPrepend(
        [0, 0],
        listPrepend(
          [0, 5],
          listPrepend(
            [1, 6],
            listPrepend(
              [3, 6],
              listPrepend([4, 5], listPrepend([4, 0], $List$Empty$const)),
            ),
          ),
        ),
      ),
      $List$Empty$const,
    );
  } else if (c === "V") {
    return listPrepend(
      listPrepend(
        [0, 0],
        listPrepend([2, 6], listPrepend([4, 0], $List$Empty$const)),
      ),
      $List$Empty$const,
    );
  } else if (c === "W") {
    return listPrepend(
      listPrepend(
        [0, 0],
        listPrepend(
          [1, 6],
          listPrepend(
            [2, 3],
            listPrepend([3, 6], listPrepend([4, 0], $List$Empty$const)),
          ),
        ),
      ),
      $List$Empty$const,
    );
  } else if (c === "X") {
    return listPrepend(
      listPrepend([0, 0], listPrepend([4, 6], $List$Empty$const)),
      listPrepend(
        listPrepend([4, 0], listPrepend([0, 6], $List$Empty$const)),
        $List$Empty$const,
      ),
    );
  } else if (c === "Y") {
    return listPrepend(
      listPrepend(
        [0, 0],
        listPrepend([2, 3], listPrepend([4, 0], $List$Empty$const)),
      ),
      listPrepend(
        listPrepend([2, 3], listPrepend([2, 6], $List$Empty$const)),
        $List$Empty$const,
      ),
    );
  } else if (c === "Z") {
    return listPrepend(
      listPrepend(
        [0, 0],
        listPrepend(
          [4, 0],
          listPrepend([0, 6], listPrepend([4, 6], $List$Empty$const)),
        ),
      ),
      $List$Empty$const,
    );
  } else if (c === "0") {
    return $list.append(
      letter_o,
      listPrepend(
        listPrepend([4, 1], listPrepend([0, 5], $List$Empty$const)),
        $List$Empty$const,
      ),
    );
  } else if (c === "1") {
    return listPrepend(
      listPrepend(
        [1, 1],
        listPrepend([2, 0], listPrepend([2, 6], $List$Empty$const)),
      ),
      listPrepend(
        listPrepend([1, 6], listPrepend([3, 6], $List$Empty$const)),
        $List$Empty$const,
      ),
    );
  } else if (c === "2") {
    return listPrepend(
      listPrepend(
        [0, 1],
        listPrepend(
          [1, 0],
          listPrepend(
            [3, 0],
            listPrepend(
              [4, 1],
              listPrepend(
                [4, 2],
                listPrepend([0, 6], listPrepend([4, 6], $List$Empty$const)),
              ),
            ),
          ),
        ),
      ),
      $List$Empty$const,
    );
  } else if (c === "3") {
    return listPrepend(
      listPrepend(
        [0, 1],
        listPrepend(
          [1, 0],
          listPrepend(
            [3, 0],
            listPrepend(
              [4, 1],
              listPrepend(
                [4, 2],
                listPrepend([3, 3], listPrepend([1, 3], $List$Empty$const)),
              ),
            ),
          ),
        ),
      ),
      listPrepend(
        listPrepend(
          [3, 3],
          listPrepend(
            [4, 4],
            listPrepend(
              [4, 5],
              listPrepend(
                [3, 6],
                listPrepend([1, 6], listPrepend([0, 5], $List$Empty$const)),
              ),
            ),
          ),
        ),
        $List$Empty$const,
      ),
    );
  } else if (c === "4") {
    return listPrepend(
      listPrepend(
        [3, 6],
        listPrepend(
          [3, 0],
          listPrepend([0, 4], listPrepend([4, 4], $List$Empty$const)),
        ),
      ),
      $List$Empty$const,
    );
  } else if (c === "5") {
    return listPrepend(
      listPrepend(
        [4, 0],
        listPrepend(
          [0, 0],
          listPrepend(
            [0, 3],
            listPrepend(
              [3, 3],
              listPrepend(
                [4, 4],
                listPrepend(
                  [4, 5],
                  listPrepend([3, 6], listPrepend([0, 6], $List$Empty$const)),
                ),
              ),
            ),
          ),
        ),
      ),
      $List$Empty$const,
    );
  } else if (c === "6") {
    return listPrepend(
      listPrepend(
        [3, 0],
        listPrepend(
          [1, 0],
          listPrepend(
            [0, 1],
            listPrepend(
              [0, 5],
              listPrepend(
                [1, 6],
                listPrepend(
                  [3, 6],
                  listPrepend(
                    [4, 5],
                    listPrepend(
                      [4, 4],
                      listPrepend(
                        [3, 3],
                        listPrepend([0, 3], $List$Empty$const),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
      $List$Empty$const,
    );
  } else if (c === "7") {
    return listPrepend(
      listPrepend(
        [0, 0],
        listPrepend([4, 0], listPrepend([1, 6], $List$Empty$const)),
      ),
      $List$Empty$const,
    );
  } else if (c === "8") {
    return listPrepend(
      toList([
        [1, 3],
        [0, 2],
        [0, 1],
        [1, 0],
        [3, 0],
        [4, 1],
        [4, 2],
        [3, 3],
        [1, 3],
        [0, 4],
        [0, 5],
        [1, 6],
        [3, 6],
        [4, 5],
        [4, 4],
        [3, 3],
      ]),
      $List$Empty$const,
    );
  } else if (c === "9") {
    return listPrepend(
      listPrepend(
        [4, 3],
        listPrepend(
          [1, 3],
          listPrepend(
            [0, 2],
            listPrepend(
              [0, 1],
              listPrepend(
                [1, 0],
                listPrepend(
                  [3, 0],
                  listPrepend(
                    [4, 1],
                    listPrepend(
                      [4, 5],
                      listPrepend(
                        [3, 6],
                        listPrepend([1, 6], $List$Empty$const),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ),
        ),
      ),
      $List$Empty$const,
    );
  } else if (c === "!") {
    return listPrepend(
      listPrepend([2, 0], listPrepend([2, 4], $List$Empty$const)),
      listPrepend(listPrepend([2, 6], $List$Empty$const), $List$Empty$const),
    );
  } else if (c === "?") {
    return listPrepend(
      listPrepend(
        [0, 1],
        listPrepend(
          [1, 0],
          listPrepend(
            [3, 0],
            listPrepend(
              [4, 1],
              listPrepend(
                [4, 2],
                listPrepend([2, 3], listPrepend([2, 4], $List$Empty$const)),
              ),
            ),
          ),
        ),
      ),
      listPrepend(listPrepend([2, 6], $List$Empty$const), $List$Empty$const),
    );
  } else if (c === ".") {
    return listPrepend(
      listPrepend([2, 6], $List$Empty$const),
      $List$Empty$const,
    );
  } else if (c === ",") {
    return listPrepend(
      listPrepend(
        [2, 5],
        listPrepend([2, 6], listPrepend([1, 7], $List$Empty$const)),
      ),
      $List$Empty$const,
    );
  } else if (c === ":") {
    return listPrepend(
      listPrepend([2, 2], $List$Empty$const),
      listPrepend(listPrepend([2, 5], $List$Empty$const), $List$Empty$const),
    );
  } else if (c === ";") {
    return listPrepend(
      listPrepend([2, 2], $List$Empty$const),
      listPrepend(
        listPrepend(
          [2, 5],
          listPrepend([2, 6], listPrepend([1, 7], $List$Empty$const)),
        ),
        $List$Empty$const,
      ),
    );
  } else if (c === "'") {
    return listPrepend(
      listPrepend([2, 0], listPrepend([2, 2], $List$Empty$const)),
      $List$Empty$const,
    );
  } else if (c === "\"") {
    return listPrepend(
      listPrepend([1, 0], listPrepend([1, 2], $List$Empty$const)),
      listPrepend(
        listPrepend([3, 0], listPrepend([3, 2], $List$Empty$const)),
        $List$Empty$const,
      ),
    );
  } else if (c === "-") {
    return listPrepend(
      listPrepend([1, 3], listPrepend([3, 3], $List$Empty$const)),
      $List$Empty$const,
    );
  } else if (c === "+") {
    return listPrepend(
      listPrepend([0, 3], listPrepend([4, 3], $List$Empty$const)),
      listPrepend(
        listPrepend([2, 1], listPrepend([2, 5], $List$Empty$const)),
        $List$Empty$const,
      ),
    );
  } else if (c === "=") {
    return listPrepend(
      listPrepend([0, 2], listPrepend([4, 2], $List$Empty$const)),
      listPrepend(
        listPrepend([0, 4], listPrepend([4, 4], $List$Empty$const)),
        $List$Empty$const,
      ),
    );
  } else if (c === "*") {
    return listPrepend(
      listPrepend([2, 1], listPrepend([2, 5], $List$Empty$const)),
      listPrepend(
        listPrepend([0, 2], listPrepend([4, 4], $List$Empty$const)),
        listPrepend(
          listPrepend([0, 4], listPrepend([4, 2], $List$Empty$const)),
          $List$Empty$const,
        ),
      ),
    );
  } else if (c === "/") {
    return listPrepend(
      listPrepend([4, 0], listPrepend([0, 6], $List$Empty$const)),
      $List$Empty$const,
    );
  } else if (c === "%") {
    return listPrepend(
      listPrepend([4, 0], listPrepend([0, 6], $List$Empty$const)),
      listPrepend(
        listPrepend([0, 1], $List$Empty$const),
        listPrepend(listPrepend([4, 5], $List$Empty$const), $List$Empty$const),
      ),
    );
  } else if (c === "#") {
    return listPrepend(
      listPrepend([1, 0], listPrepend([1, 6], $List$Empty$const)),
      listPrepend(
        listPrepend([3, 0], listPrepend([3, 6], $List$Empty$const)),
        listPrepend(
          listPrepend([0, 2], listPrepend([4, 2], $List$Empty$const)),
          listPrepend(
            listPrepend([0, 4], listPrepend([4, 4], $List$Empty$const)),
            $List$Empty$const,
          ),
        ),
      ),
    );
  } else if (c === "(") {
    return listPrepend(
      listPrepend(
        [3, 0],
        listPrepend(
          [1, 2],
          listPrepend([1, 4], listPrepend([3, 6], $List$Empty$const)),
        ),
      ),
      $List$Empty$const,
    );
  } else if (c === ")") {
    return listPrepend(
      listPrepend(
        [1, 0],
        listPrepend(
          [3, 2],
          listPrepend([3, 4], listPrepend([1, 6], $List$Empty$const)),
        ),
      ),
      $List$Empty$const,
    );
  } else if (c === "<") {
    return listPrepend(
      listPrepend(
        [4, 0],
        listPrepend([0, 3], listPrepend([4, 6], $List$Empty$const)),
      ),
      $List$Empty$const,
    );
  } else if (c === ">") {
    return listPrepend(
      listPrepend(
        [0, 0],
        listPrepend([4, 3], listPrepend([0, 6], $List$Empty$const)),
      ),
      $List$Empty$const,
    );
  } else if (c === "_") {
    return listPrepend(
      listPrepend([0, 6], listPrepend([4, 6], $List$Empty$const)),
      $List$Empty$const,
    );
  } else {
    return $List$Empty$const;
  }
}

/**
 * The strokes of text in world coordinates, top-left corner at start, letters
 * size tall. "\n" starts a new line.
 * 
 * @ignore
 */
function text_strokes(start, size, text) {
  let scale = divideFloat(size, grid_height);
  let _pipe = text;
  let _pipe$1 = $string.uppercase(_pipe);
  let _pipe$2 = $string.split(_pipe$1, "\n");
  let _pipe$3 = $list.index_map(
    _pipe$2,
    (line, row) => {
      let _pipe$3 = line;
      let _pipe$4 = $string.to_graphemes(_pipe$3);
      let _pipe$5 = $list.index_map(
        _pipe$4,
        (c, col) => {
          let ox = $int.to_float(col) * advance;
          let oy = $int.to_float(row) * line_height;
          return $list.map(
            glyph(c),
            (stroke) => {
              let _block;
              if (stroke instanceof $Empty) {
                _block = stroke;
              } else if (stroke.tail instanceof $Empty) {
                let x = stroke.head[0];
                let y = stroke.head[1];
                _block = listPrepend(
                  [x, y],
                  listPrepend([x, y], $List$Empty$const),
                );
              } else {
                _block = stroke;
              }
              let stroke$1 = _block;
              let points = $list.map(
                stroke$1,
                (p) => {
                  return new Point(
                    start.x + ((ox + $int.to_float(p[0])) * scale),
                    start.y + ((oy + $int.to_float(p[1])) * scale),
                  );
                },
              );
              if (points instanceof $Empty) {
                return points;
              } else {
                let $ = points.tail;
                if ($ instanceof $Empty) {
                  return points;
                } else if ($.tail instanceof $Empty) {
                  let a = points.head;
                  let b = $.head;
                  if (isEqual(a, b)) {
                    return listPrepend(
                      a,
                      listPrepend(
                        new Point(b.x, b.y + (dot * scale)),
                        $List$Empty$const,
                      ),
                    );
                  } else {
                    return points;
                  }
                } else {
                  return points;
                }
              }
            },
          );
        },
      );
      return $list.flatten(_pipe$5);
    },
  );
  return $list.flatten(_pipe$3);
}

function shape_paths(loop$s, loop$path, loop$color, loop$glow) {
  while (true) {
    let s = loop$s;
    let path = loop$path;
    let color = loop$color;
    let glow = loop$glow;
    if (s instanceof Line) {
      let a = s.start;
      let b = s.end;
      return listPrepend(
        new RenderPath(
          listPrepend(a, listPrepend(b, $List$Empty$const)),
          path.thickness,
          color,
          path.start,
          path.end,
          glow,
        ),
        $List$Empty$const,
      );
    } else if (s instanceof Text) {
      let start = s.start;
      let size = s.size;
      let text = s.text;
      let strokes = text_strokes(start, size, text);
      let lengths = $list.map(strokes, polyline_length);
      let total = $float.sum(lengths);
      let duration = path.end - path.start;
      let $ = $list.map_fold(
        $list.zip(strokes, lengths),
        0.0,
        (done, pair) => {
          let points = pair[0];
          let length = pair[1];
          let _block;
          let $2 = (duration > 0.0) && (total > 0.0);
          if ($2) {
            _block = [
              path.start + (divideFloat((duration * done), total)),
              path.start + (divideFloat((duration * (done + length)), total)),
            ];
          } else {
            _block = [path.start, path.end];
          }
          let $1 = _block;
          let from = $1[0];
          let to = $1[1];
          return [
            done + length,
            new RenderPath(points, path.thickness, color, from, to, glow),
          ];
        },
      );
      let paths = $[1];
      return paths;
    } else {
      let inner = s.shape;
      let blur = s.blur;
      loop$s = inner;
      loop$path = path;
      loop$color = color;
      loop$glow = $float.max(blur, 0.0);
    }
  }
}

/**
 * Every RenderPath that draws path: one for most shapes, and one per stroke of
 * a Text, which share the path's time window in proportion to their lengths so
 * the words are written out stroke by stroke.
 */
export function render_paths(path, color) {
  return shape_paths(path.shape, path, color, 0.0);
}

/**
 * The first RenderPath of a path. A Text path can produce several (one per
 * stroke), so use render_paths to draw everything.
 */
export function render_path(path, color) {
  let $ = render_paths(path, color);
  if ($ instanceof $Empty) {
    return new RenderPath(
      $List$Empty$const,
      path.thickness,
      color,
      path.start,
      path.end,
      0.0,
    );
  } else {
    let first = $.head;
    return first;
  }
}
