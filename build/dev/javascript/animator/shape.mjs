import { CustomType as $CustomType } from "./gleam.mjs";

export class Point extends $CustomType {
  constructor(x, y) {
    super();
    this.x = x;
    this.y = y;
  }
}
export const Point$Point = (x, y) => new Point(x, y);
export const Point$isPoint = (value) => value instanceof Point;
export const Point$Point$x = (value) => value.x;
export const Point$Point$0 = (value) => value.x;
export const Point$Point$y = (value) => value.y;
export const Point$Point$1 = (value) => value.y;

export class Line extends $CustomType {
  constructor(start, end) {
    super();
    this.start = start;
    this.end = end;
  }
}
export const Shape$Line = (start, end) => new Line(start, end);
export const Shape$isLine = (value) => value instanceof Line;
export const Shape$Line$start = (value) => value.start;
export const Shape$Line$0 = (value) => value.start;
export const Shape$Line$end = (value) => value.end;
export const Shape$Line$1 = (value) => value.end;

export class Text extends $CustomType {
  constructor(start, size, text) {
    super();
    this.start = start;
    this.size = size;
    this.text = text;
  }
}
export const Shape$Text = (start, size, text) => new Text(start, size, text);
export const Shape$isText = (value) => value instanceof Text;
export const Shape$Text$start = (value) => value.start;
export const Shape$Text$0 = (value) => value.start;
export const Shape$Text$size = (value) => value.size;
export const Shape$Text$1 = (value) => value.size;
export const Shape$Text$text = (value) => value.text;
export const Shape$Text$2 = (value) => value.text;

export class Glow extends $CustomType {
  constructor(shape, blur) {
    super();
    this.shape = shape;
    this.blur = blur;
  }
}
export const Shape$Glow = (shape, blur) => new Glow(shape, blur);
export const Shape$isGlow = (value) => value instanceof Glow;
export const Shape$Glow$shape = (value) => value.shape;
export const Shape$Glow$0 = (value) => value.shape;
export const Shape$Glow$blur = (value) => value.blur;
export const Shape$Glow$1 = (value) => value.blur;

export class Path extends $CustomType {
  constructor(shape, start, end, thickness) {
    super();
    this.shape = shape;
    this.start = start;
    this.end = end;
    this.thickness = thickness;
  }
}
export const Path$Path = (shape, start, end, thickness) =>
  new Path(shape, start, end, thickness);
export const Path$isPath = (value) => value instanceof Path;
export const Path$Path$shape = (value) => value.shape;
export const Path$Path$0 = (value) => value.shape;
export const Path$Path$start = (value) => value.start;
export const Path$Path$1 = (value) => value.start;
export const Path$Path$end = (value) => value.end;
export const Path$Path$2 = (value) => value.end;
export const Path$Path$thickness = (value) => value.thickness;
export const Path$Path$3 = (value) => value.thickness;
