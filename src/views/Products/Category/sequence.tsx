import React, { useState, useEffect, useRef } from "react";
import { records } from "./dummy";
import { useNavigate } from "react-router-dom";
import MerchantLayout from "src/components/Layouts/MerchantLayout";
import { Switch, IconButton, Grid, Button as ButtonMUI, Box, Select, MenuItem } from "@mui/material";
import { DeleteBrandProps,
  getBrand,
  removeBrand,
  BrandData,
  BrandResponseProps } from "src/redux/brands";
import { deleteUser } from "src/redux/deleteUser";
import useRedux from "src/redux/useRedux";
import { NormalText } from "src/components/styled/text.styled";
import styles from "./styles";

const items = [
    {
      id: 0,
      title: "Banana",
      icon: "🍌",
      body:
        "Vestibulum luctus euismod ultrices. Lorem ipsum dolor sit amet, consectetur adipiscing elit."
    },
    {
      id: 1,
      title: "Lemon",
      icon: "🍋",
      body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
    },
    {
      id: 2,
      title: "Pear",
      icon: "🍐",
      body:
        "Vestibulum luctus euismod ultrices. Nam placerat semper risus, nec blandit purus suscipit nec. Integer varius egestas rhoncus."
    },
    {
      id: 3,
      title: "Strawberry",
      icon: "🍓",
      body:
        "Fusce sagittis, nisl commodo bibendum tempor, lacus ex vulputate nisi, in iaculis nulla lorem ac urna. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Mauris pharetra lobortis facilisis."
    },
    {
      id: 4,
      title: "Tangerine",
      icon: "🍊",
      body:
        "Curabitur pharetra nulla risus, id gravida erat molestie sit amet. Sed tortor metus, sagittis in varius vel, pharetra venenatis tortor. Aenean diam mauris, hendrerit sed laoreet vitae, posuere lobortis tortor. Ut gravida vestibulum consectetur."
    },
    {
      id: 5,
      title: "Grapes",
      icon: "🍇",
      body:
        "Mauris ultrices magna eget ex auctor, in convallis eros condimentum. Donec scelerisque tristique dolor vel posuere. Fusce felis eros, vulputate ut fringilla sed, congue ut ipsum. Donec molestie augue sed neque fermentum molestie. Proin vitae urna vitae nibh auctor commodo vel non nibh."
    },
    {
      id: 6,
      title: "Watermelon",
      icon: "🍉",
      body:
        "Pellentesque risus lectus, mollis nec porttitor eu, bibendum quis tortor. Vestibulum sed scelerisque tortor. Cras scelerisque et augue et pharetra. Maecenas facilisis tempor diam at egestas. Aliquam fermentum interdum augue eget varius. Nunc vestibulum mi nibh."
    }
];

const UserListPage = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<BrandResponseProps>(
    {} as BrandResponseProps
  );
  const [offset, setOffset] = useState(1)
  const [limit, setLimit] = useState(10)
  const [filter, setFilter] = useState('')
  const [loading , setLoading] = useState(true)
  const [openModal, setOpenModal] = useState(false);
  const [idUser, setIdUser] = useState(0);
  const [statusDel, setStatusDel] = useState('');
  const [itemList, setItemList] = useState(items);
  const dragItem = useRef<any>(0);
  const dragOverItem = useRef<any>(0);

  const handleDeleteUser = (id : any) => {
    setIdUser(id);
    setOpenModal(true);
  }


  const {
    thunkDispatch,
    storeState: { Auth, User },
  } = useRedux();

  const getAll = () => {
    thunkDispatch(
      getBrand({
        filter: filter,
        limit: limit,
        offset: offset,
      })
    )
      .unwrap()
      .then((res) => {
        if (res && res.status == "success") {
          setData(res.data);
        }
      })
      .catch((err) => {
        console.error(err);
      });
    setLoading(false);
  };

  React.useEffect(() => {
    getAll();
  }, [filter, limit, offset]);

  useEffect(() => {
    getAll()
  }, []);

  const dragStart = (e: any, position: any) => {
    dragItem.current = position;
    console.log(e.target.innerHTML);
  };

  const dragEnter = (e: any, position: any) => {
    dragOverItem.current = position;
    console.log(e.target.innerHTML);
  };

  const drop = (e : any) => {
    const copyListItems = [...itemList];
    const dragItemContent = copyListItems[dragItem.current];
    copyListItems.splice(dragItem.current, 1);
    copyListItems.splice(dragOverItem.current, 0, dragItemContent);
    dragItem.current = null;
    dragOverItem.current = null;
    setItemList(copyListItems);
  };
  
  return (
    <MerchantLayout>
      <Box sx={[styles.boxStyled, styles.width100p, styles.padding20]}>
        <NormalText textAlign="start"
            fontWeight={"bold"}
            fontSize={"18px"}
            margin={"0 0 20px 0"}>
            Sequence
        </NormalText>
        {itemList.map((item, index) => (
            <div 
              style={{backgroundColor:'white', marginLeft: 20, marginRight: 20, textAlign:'center', fontSize:'16px', border: '1px #ccc solid', padding: 10}}
              key={index}
              draggable
              onDragStart={(e : any) => dragStart(e, index)}
              onDragEnter={(e: any) => dragEnter(e, index)}
              onDragEnd={drop}
              onDragOver={(e: any) => e.preventDefault()}
              >
                {item.title}
            </div>
        ))}
     </Box>
    </MerchantLayout>
  );
};

export default UserListPage;
