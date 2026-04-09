import React, { Component } from "react";
import { Polyline } from "react-native-maps";

export default class AnimatedPolyline extends Component {
  constructor(props) {
    super(props);
    this.state = {
      coords: [],
    };
  }

  componentDidMount() {
    if (this.props.coordinates && this.props.coordinates.length > 0) {
      this._animate(this.props.coordinates);
    }
  }

  componentDidUpdate(prevProps) {
    if (prevProps.coordinates !== this.props.coordinates) {
      this._animate(this.props.coordinates);
    }
  }

  componentWillUnmount() {
    clearInterval(this.interval);
  }

  shouldComponentUpdate(nextProps, nextState) {
    return (
      nextState.coords.length !== this.state.coords.length ||
      nextProps.strokeColor !== this.props.strokeColor ||
      nextProps.strokeWidth !== this.props.strokeWidth
    );
  }

  _animate(allCoords) {
    if (!allCoords || allCoords.length === 0) {
      this.setState({ coords: [] });
      return;
    }

    const len = allCoords.length;
    let completed = 0;

    this.setState({ coords: [] });

    const steps = Math.max(1, Math.floor(len / 20));
    clearInterval(this.interval);

    this.interval = setInterval(() => {
      const nextCoords = this.state.coords.slice(0);
      for (let i = completed; i < completed + steps && i < len; i += 1) {
        if (allCoords[i]) {
          nextCoords.push(allCoords[i]);
        }
      }

      this.setState({ coords: nextCoords });

      if (completed >= len) {
        clearInterval(this.interval);
      }
      completed += steps;
    }, this.props.interval || 10);
  }

  render() {
    const { coords } = this.state;
    if (coords.length < 2) return null;

    return <Polyline {...this.props} coordinates={coords} />;
  }
}
