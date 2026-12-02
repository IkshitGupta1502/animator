import * as $float from "../gleam_stdlib/gleam/float.mjs";
import * as $int from "../gleam_stdlib/gleam/int.mjs";
import * as $list from "../gleam_stdlib/gleam/list.mjs";
import * as $result from "../gleam_stdlib/gleam/result.mjs";
import * as $string from "../gleam_stdlib/gleam/string.mjs";
import * as $lustre from "../lustre/lustre.mjs";
import * as $attr from "../lustre/lustre/attribute.mjs";
import * as $effect from "../lustre/lustre/effect.mjs";
import * as $element from "../lustre/lustre/element.mjs";
import * as $html from "../lustre/lustre/element/html.mjs";
import * as $event from "../lustre/lustre/event.mjs";
import * as $builtins from "./builtins.mjs";
import * as $data from "./data.mjs";
import * as $drawing from "./drawing.mjs";
import * as $editor from "./editor.mjs";
import * as $errors from "./errors.mjs";
import {
  Ok,
  Empty as $Empty,
  List$Empty$const as $List$Empty$const,
  prepend as listPrepend,
  CustomType as $CustomType,
  makeError,
  remainderInt,
} from "./gleam.mjs";
import * as $parser from "./parser.mjs";
import * as $render from "./render.mjs";
import * as $shape from "./shape.mjs";

const FILEPATH = "src/app.gleam";

export class Model extends $CustomType {
  constructor(library, source, code_open, error, shape, speed) {
    super();
    this.library = library;
    this.source = source;
    this.code_open = code_open;
    this.error = error;
    this.shape = shape;
    this.speed = speed;
  }
}
export const Model$Model = (library, source, code_open, error, shape, speed) =>
  new Model(library, source, code_open, error, shape, speed);
export const Model$isModel = (value) => value instanceof Model;
export const Model$Model$library = (value) => value.library;
export const Model$Model$0 = (value) => value.library;
export const Model$Model$source = (value) => value.source;
export const Model$Model$1 = (value) => value.source;
export const Model$Model$code_open = (value) => value.code_open;
export const Model$Model$2 = (value) => value.code_open;
export const Model$Model$error = (value) => value.error;
export const Model$Model$3 = (value) => value.error;
export const Model$Model$shape = (value) => value.shape;
export const Model$Model$4 = (value) => value.shape;
export const Model$Model$speed = (value) => value.speed;
export const Model$Model$5 = (value) => value.speed;

export class SetCode extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetCode = ($0) => new SetCode($0);
export const Msg$isSetCode = (value) => value instanceof SetCode;
export const Msg$SetCode$0 = (value) => value[0];

export class ToggleCode extends $CustomType {}
export const Msg$ToggleCode$const = new ToggleCode();
export const Msg$ToggleCode = () => Msg$ToggleCode$const;
export const Msg$isToggleCode = (value) => value instanceof ToggleCode;

export class SetShape extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetShape = ($0) => new SetShape($0);
export const Msg$isSetShape = (value) => value instanceof SetShape;
export const Msg$SetShape$0 = (value) => value[0];

export class SetSpeed extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SetSpeed = ($0) => new SetSpeed($0);
export const Msg$isSetSpeed = (value) => value instanceof SetSpeed;
export const Msg$SetSpeed$0 = (value) => value[0];

export class ResetClock extends $CustomType {}
export const Msg$ResetClock$const = new ResetClock();
export const Msg$ResetClock = () => Msg$ResetClock$const;
export const Msg$isResetClock = (value) => value instanceof ResetClock;

export class SelectDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$SelectDrawing = ($0) => new SelectDrawing($0);
export const Msg$isSelectDrawing = (value) => value instanceof SelectDrawing;
export const Msg$SelectDrawing$0 = (value) => value[0];

export class NewDrawing extends $CustomType {}
export const Msg$NewDrawing$const = new NewDrawing();
export const Msg$NewDrawing = () => Msg$NewDrawing$const;
export const Msg$isNewDrawing = (value) => value instanceof NewDrawing;

export class CreateDrawing extends $CustomType {
  constructor($0) {
    super();
    this[0] = $0;
  }
}
export const Msg$CreateDrawing = ($0) => new CreateDrawing($0);
export const Msg$isCreateDrawing = (value) => value instanceof CreateDrawing;
export const Msg$CreateDrawing$0 = (value) => value[0];

const colors = /* @__PURE__ */ listPrepend(
  "#f0c060",
  listPrepend(
    "#7fd1ff",
    listPrepend(
      "#ff8fa3",
      listPrepend("#a6e3a1", listPrepend("#cba6f7", $List$Empty$const)),
    ),
  ),
);

const new_drawing_code = "fn draw(shape_slider: Int) -> List(Path) {\n  [Path(Line(Point(0, 0), Point(100, 100)), 0, 10, 2)]\n}\n";

/**
 * Your app's public address, once you've deployed it in Problem 13, such as
 * "https://your-username.github.io/animator/".
 */
export const public_url = "https://ikshitgupta1502.github.io/animator/";

/**
 * Set to True if you would like your app's URL included in the course gallery.
 */
export const include_app_in_gallery = false;

/**
 * A link to your video from Problem 14, which anyone with the link can watch.
 */
export const video_url = "https://drive.google.com/file/d/1nN_MKi2p2MtPrjyHp5vrhI0HKwMsnhU9/view";

/**
 * Set to True if you would like your video included in the course gallery.
 */
export const include_video_in_gallery = false;

function color_for(i) {
  let $ = $list.drop(colors, remainderInt(i, $list.length(colors)));
  if ($ instanceof $Empty) {
    return "#f0c060";
  } else {
    let c = $.head;
    return c;
  }
}

function run_source(shape_slider, source) {
  let $ = $parser.parse_program(source, $builtins.global_frame());
  if ($ instanceof Ok) {
    let program = $[0];
    let _pipe = $drawing.try_draw(shape_slider, program);
    return $result.map_error(_pipe, $errors.error_message);
  } else {
    return $;
  }
}

function redraw(model) {
  let _block;
  let $1 = run_source(model.shape, model.source);
  if ($1 instanceof Ok) {
    let paths = $1[0];
    _block = [paths, ""];
  } else {
    let msg = $1[0];
    _block = [$List$Empty$const, msg];
  }
  let $ = _block;
  let paths = $[0];
  let error = $[1];
  let _block$1;
  let _pipe = $list.index_map(
    paths,
    (path, i) => { return $render.render_paths(path, color_for(i)); },
  );
  _block$1 = $list.flatten(_pipe);
  let render_paths = _block$1;
  return [
    new Model(
      model.library,
      model.source,
      model.code_open,
      error,
      model.shape,
      model.speed,
    ),
    $effect.from((_) => { return $render.set_drawing(render_paths); }),
  ];
}

export function init(_) {
  let library = $data.load();
  let source = $data.current_source(library);
  let model = new Model(library, source, true, "", 50, 100);
  let $ = redraw(model);
  let model$1 = $[0];
  let draw = $[1];
  return [
    model$1,
    $effect.batch(
      listPrepend(
        $editor.mount(source, (var0) => { return new SetCode(var0); }),
        listPrepend(
          $effect.from((_) => { return $render.set_speed(1.0); }),
          listPrepend(draw, $List$Empty$const),
        ),
      ),
    ),
  ];
}

function save(library) {
  return $effect.from((_) => { return $data.save(library); });
}

function open(model, library) {
  let source = $data.current_source(library);
  let $ = redraw(
    new Model(
      library,
      source,
      model.code_open,
      model.error,
      model.shape,
      model.speed,
    ),
  );
  let model$1 = $[0];
  let draw = $[1];
  return [
    model$1,
    $effect.batch(
      listPrepend(
        save(library),
        listPrepend(
          $editor.mount(source, (var0) => { return new SetCode(var0); }),
          listPrepend(
            $effect.from((_) => { return $render.reset_clock(); }),
            listPrepend(draw, $List$Empty$const),
          ),
        ),
      ),
    ),
  ];
}

export function update(model, msg) {
  if (msg instanceof SetCode) {
    let text = msg[0];
    let library = $data.update_current(model.library, text);
    let $ = redraw(
      new Model(
        library,
        text,
        model.code_open,
        model.error,
        model.shape,
        model.speed,
      ),
    );
    let model$1 = $[0];
    let draw = $[1];
    return [
      model$1,
      $effect.batch(
        listPrepend(save(library), listPrepend(draw, $List$Empty$const)),
      ),
    ];
  } else if (msg instanceof ToggleCode) {
    return [
      new Model(
        model.library,
        model.source,
        !model.code_open,
        model.error,
        model.shape,
        model.speed,
      ),
      $effect.none(),
    ];
  } else if (msg instanceof SetShape) {
    let value = msg[0];
    let $ = $int.parse(value);
    if ($ instanceof Ok) {
      let shape = $[0];
      return redraw(
        new Model(
          model.library,
          model.source,
          model.code_open,
          model.error,
          shape,
          model.speed,
        ),
      );
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof SetSpeed) {
    let value = msg[0];
    let $ = $int.parse(value);
    if ($ instanceof Ok) {
      let speed = $[0];
      return [
        new Model(
          model.library,
          model.source,
          model.code_open,
          model.error,
          model.shape,
          speed,
        ),
        $effect.from(
          (_) => { return $render.set_speed($int.to_float(speed) / 100.0); },
        ),
      ];
    } else {
      return [model, $effect.none()];
    }
  } else if (msg instanceof ResetClock) {
    return [model, $effect.from((_) => { return $render.reset_clock(); })];
  } else if (msg instanceof SelectDrawing) {
    let name = msg[0];
    return open(model, $data.select(model.library, name));
  } else if (msg instanceof NewDrawing) {
    return [
      model,
      $effect.from(
        (dispatch) => {
          let $ = $string.trim($data.prompt_drawing_name());
          if ($ === "") {
            return undefined;
          } else {
            let name = $;
            return dispatch(new CreateDrawing(name));
          }
        },
      ),
    ];
  } else {
    let name = msg[0];
    return open(model, $data.add(model.library, name, new_drawing_code));
  }
}

function view_error(model) {
  let $ = model.error;
  if ($ === "") {
    return $element.none();
  } else {
    let msg = $;
    return $html.pre(
      listPrepend($attr.class$("output"), $List$Empty$const),
      listPrepend($html.text(msg), $List$Empty$const),
    );
  }
}

function view_controls(model) {
  return $html.div(
    listPrepend($attr.class$("controls"), $List$Empty$const),
    listPrepend(
      $html.select(
        listPrepend(
          $attr.attribute("data-test-id", "drawing-select"),
          listPrepend(
            $event.on_input((var0) => { return new SelectDrawing(var0); }),
            $List$Empty$const,
          ),
        ),
        $list.map(
          model.library.drawings,
          (d) => {
            let name = d[0];
            return $html.option(
              listPrepend(
                $attr.value(name),
                listPrepend(
                  $attr.selected(name === model.library.current),
                  $List$Empty$const,
                ),
              ),
              name,
            );
          },
        ),
      ),
      listPrepend(
        $html.button(
          listPrepend(
            $attr.class$("icon-btn"),
            listPrepend(
              $event.on_click(Msg$NewDrawing$const),
              $List$Empty$const,
            ),
          ),
          listPrepend($html.text("+ New"), $List$Empty$const),
        ),
        listPrepend(
          $html.label(
            $List$Empty$const,
            listPrepend(
              $html.text("Shape "),
              listPrepend(
                $html.input(
                  listPrepend(
                    $attr.type_("range"),
                    listPrepend(
                      $attr.attribute("min", "0"),
                      listPrepend(
                        $attr.attribute("max", "100"),
                        listPrepend(
                          $attr.attribute("step", "1"),
                          listPrepend(
                            $attr.value($int.to_string(model.shape)),
                            listPrepend(
                              $attr.attribute("data-test-id", "shape-slider"),
                              listPrepend(
                                $event.on_input(
                                  (var0) => { return new SetShape(var0); },
                                ),
                                $List$Empty$const,
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                ),
                listPrepend(
                  $html.text($int.to_string(model.shape)),
                  $List$Empty$const,
                ),
              ),
            ),
          ),
          listPrepend(
            $html.label(
              $List$Empty$const,
              listPrepend(
                $html.text("Speed "),
                listPrepend(
                  $html.input(
                    listPrepend(
                      $attr.type_("range"),
                      listPrepend(
                        $attr.attribute("min", "-300"),
                        listPrepend(
                          $attr.attribute("max", "300"),
                          listPrepend(
                            $attr.attribute("step", "10"),
                            listPrepend(
                              $attr.value($int.to_string(model.speed)),
                              listPrepend(
                                $attr.attribute("data-test-id", "speed-slider"),
                                listPrepend(
                                  $event.on_input(
                                    (var0) => { return new SetSpeed(var0); },
                                  ),
                                  $List$Empty$const,
                                ),
                              ),
                            ),
                          ),
                        ),
                      ),
                    ),
                  ),
                  listPrepend(
                    $html.text(
                      $float.to_string($int.to_float(model.speed) / 100.0) + "x",
                    ),
                    $List$Empty$const,
                  ),
                ),
              ),
            ),
            listPrepend(
              $html.button(
                listPrepend(
                  $attr.class$("icon-btn"),
                  listPrepend(
                    $event.on_click(Msg$ResetClock$const),
                    $List$Empty$const,
                  ),
                ),
                listPrepend($html.text("Reset"), $List$Empty$const),
              ),
              $List$Empty$const,
            ),
          ),
        ),
      ),
    ),
  );
}

function view_reveal_code(model) {
  let $ = model.code_open;
  if ($) {
    return $element.none();
  } else {
    return $html.button(
      listPrepend(
        $attr.class$("icon-btn reveal-code"),
        listPrepend(
          $attr.attribute("title", "Show code"),
          listPrepend($event.on_click(Msg$ToggleCode$const), $List$Empty$const),
        ),
      ),
      listPrepend($html.text("⟩"), $List$Empty$const),
    );
  }
}

function view_anim(model) {
  return $html.div(
    listPrepend($attr.class$("canvas-area"), $List$Empty$const),
    listPrepend(
      view_reveal_code(model),
      listPrepend(
        view_controls(model),
        listPrepend(
          $html.canvas(
            listPrepend(
              $attr.id("animation-canvas"),
              listPrepend($attr.class$("canvas"), $List$Empty$const),
            ),
          ),
          listPrepend(view_error(model), $List$Empty$const),
        ),
      ),
    ),
  );
}

export function view(model) {
  let _block;
  let $ = model.code_open;
  if ($) {
    _block = "app";
  } else {
    _block = "app code-hidden";
  }
  let app_class = _block;
  return $html.div(
    listPrepend($attr.class$(app_class), $List$Empty$const),
    listPrepend(
      $html.div(
        listPrepend($attr.class$("code-col"), $List$Empty$const),
        listPrepend($editor.view_panel(Msg$ToggleCode$const), $List$Empty$const),
      ),
      listPrepend(view_anim(model), $List$Empty$const),
    ),
  );
}

export function main() {
  let app = $lustre.application(init, update, view);
  let $ = $lustre.start(app, "#app", undefined);
  if (!($ instanceof Ok)) {
    throw makeError(
      "let_assert",
      FILEPATH,
      "app",
      298,
      "main",
      "Pattern match failed, no pattern matched the value.",
      {
        value: $,
        start: 9217,
        end: 9266,
        pattern_start: 9228,
        pattern_end: 9233
      }
    )
  }
  return undefined;
}
